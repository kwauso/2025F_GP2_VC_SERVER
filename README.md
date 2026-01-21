# VC Issuer Server (OID4VCI draft 13 / pre-authorized code)

このリポジトリは、以下の技術を使用した最小限のVerifiable Credential (VC) Issuerサーバーです:

- `@trustknots/vcknots`
- Hono + `@hono/node-server`

このサーバーは、以下の日本語ドキュメントで説明されているフローに従っています:
- `https://raw.githubusercontent.com/trustknots/vcknots/main/docs/i18n/ja/docusaurus-plugin-content-docs/current/issuer.md`

## 要件

- Node.js 18+ (推奨)
- pnpm (推奨)

## インストール

```bash
pnpm i
```

## 実行 (開発モード)

```bash
pnpm dev
```

環境変数:

- `PORT` (デフォルト: `8080`)
- `BASE_URL` (デフォルト: `http://localhost:${PORT}`)

## エンドポイント

- `GET /` (ヘルスチェック)
- `GET /.well-known/openid-credential-issuer`
- `GET /.well-known/oauth-authorization-server`
- `GET /issue/offer` (**pre-authorized code**フロー用のcredential offerを作成)
- `POST /issue/token` (`pre-authorized_code`をaccess tokenに交換)
- `POST /issue/credentials` (credentialを発行; Bearer access tokenが必要)

## リクエスト / レスポンス例

### `GET /`

**リクエスト**

```bash
curl -s http://localhost:8080/ | jq .
```

**レスポンス (例)**

```json
{
  "ok": true,
  "base_url": "http://localhost:8080",
  "endpoints": [
    "/.well-known/openid-credential-issuer",
    "/.well-known/oauth-authorization-server",
    "/issue/offer",
    "/issue/token",
    "/issue/credentials"
  ]
}
```

### `GET /.well-known/openid-credential-issuer`

**リクエスト**

```bash
curl -s http://localhost:8080/.well-known/openid-credential-issuer | jq .
```

**レスポンス (例)**

```json
{
  "credential_issuer": "http://localhost:8080",
  "authorization_servers": ["http://localhost:8080"],
  "credential_endpoint": "http://localhost:8080/issue/credentials",
  "batch_credential_endpoint": "http://localhost:8080/issue/batch_credential",
  "deferred_credential_endpoint": "http://localhost:8080/issue/deferred_credential",
  "credential_configurations_supported": {
    "MyCredential": {
      "format": "jwt_vc_json",
      "scope": "MyCredential",
      "credential_definition": {
        "type": ["VerifiableCredential", "MyCredential"]
      },
      "proof_types_supported": {
        "jwt": { "proof_signing_alg_values_supported": ["ES256"] }
      },
      "credential_signing_alg_values_supported": ["ES256"]
    }
  }
}
```

### `GET /.well-known/oauth-authorization-server`

**リクエスト**

```bash
curl -s http://localhost:8080/.well-known/oauth-authorization-server | jq .
```

**レスポンス (例)**

```json
{
  "pre-authorized_grant_anonymous_access_supported": true,
  "issuer": "http://localhost:8080",
  "authorization_endpoint": "http://localhost:8080/issue/authorize",
  "token_endpoint": "http://localhost:8080/issue/token",
  "response_types_supported": ["token"],
  "grant_types_supported": ["urn:ietf:params:oauth:grant-type:pre-authorized_code"]
}
```

### `GET /issue/offer` (pre-authorized code flow)

**リクエスト**

```bash
curl -s http://localhost:8080/issue/offer | jq .
```

**レスポンス (例)**

```json
{
  "offer": {
    "credential_issuer": "http://localhost:8080",
    "credential_configuration_ids": ["MyCredential"],
    "grants": {
      "urn:ietf:params:oauth:grant-type:pre-authorized_code": {
        "pre-authorized_code": "REDACTED_EXAMPLE"
      }
    }
  },
  "scheme": "openid-credential-offer://?credential_offer=..."
}
```

### `POST /issue/token` (pre-authorized code → access tokenへの交換)

**ヘッダー**

- `content-type: application/x-www-form-urlencoded`

**ボディ**

- `grant_type`: `urn:ietf:params:oauth:grant-type:pre-authorized_code`
- `pre-authorized_code`: `/issue/offer`から取得した値
- `tx_code`: オプション (offerで要求されている場合のみ)

**リクエスト**

```bash
curl -s -X POST http://localhost:8080/issue/token \
  -H 'content-type: application/x-www-form-urlencoded' \
  --data-urlencode 'grant_type=urn:ietf:params:oauth:grant-type:pre-authorized_code' \
  --data-urlencode 'pre-authorized_code=REPLACE_ME' | jq .
```

**レスポンス (例)**

```json
{
  "access_token": "eyJ...REDACTED",
  "token_type": "bearer",
  "expires_in": 3600,
  "c_nonce": "REDACTED",
  "c_nonce_expires_in": 300000
}
```

### `POST /issue/credentials` (VC発行)

**ヘッダー**

- `authorization: Bearer <access_token>`
- `content-type: application/json`

**ボディ (最小構成)**

- `format`: `"jwt_vc_json"`
- `credential_definition.type`: `["VerifiableCredential","MyCredential"]`
- `proof`: walletが生成したproof (JWT)
  - `proof.proof_type`: `"jwt"`
  - `proof.jwt`: walletが署名したJWT (ヘッダーに`kid`を含み、必要に応じて`c_nonce`にバインドする必要があります)

**リクエスト**

```bash
curl -s -X POST http://localhost:8080/issue/credentials \
  -H "authorization: Bearer REPLACE_ME" \
  -H "content-type: application/json" \
  -d '{
    "format": "jwt_vc_json",
    "credential_definition": { "type": ["VerifiableCredential", "MyCredential"] },
    "proof": { "proof_type": "jwt", "jwt": "REPLACE_WITH_WALLET_PROOF_JWT" }
  }' | jq .
```

**レスポンス**

- 成功時はcredential responseを返します (通常、`credential`としてJWT VCが含まれます)。
- 無効または欠落しているproofの場合は、`INVALID_PROOF`などのエラーを返します (トラブルシューティングについては上流のドキュメントを参照してください)。

## VC発行フロー (pre-authorized code)

このサーバーは、上流のドキュメントで説明されている**pre-authorized code**フローを実装しています。

1. **起動時の初期化**
   - `samples/issuer_metadata.json`と`samples/authorization_metadata.json`を読み込む
   - `credential_issuer`、`credential_endpoint`、`token_endpoint`などを設定して完全なメタデータを構築
   - `createIssuerMetadata` / `createAuthzServerMetadata`を使用してメタデータを永続化し、署名鍵を生成/保存
2. **Walletがメタデータを取得**
   - `GET /.well-known/openid-credential-issuer`
   - `GET /.well-known/oauth-authorization-server`
3. **Offerを作成**
   - `GET /issue/offer`が`pre-authorized_code`を含むcredential offerを返す
   - offerはQRコード/ディープリンク用の`openid-credential-offer://`スキームURLとしても提供される
4. **Tokenを交換**
   - Walletが`pre-authorized_code`と共に`POST /issue/token`を呼び出す
   - サーバーが`access_token`と`c_nonce`を返す
5. **VCを発行**
   - WalletがBearer `access_token`と`proof.jwt`と共に`POST /issue/credentials`を呼び出す
   - サーバーがaccess tokenとproofを検証し、その後VCを発行する

## クイックスモークテスト (curl)

### 1) Well-known

```bash
curl -s http://localhost:8080/.well-known/openid-credential-issuer | jq .
curl -s http://localhost:8080/.well-known/oauth-authorization-server | jq .
```

### 2) Credential offerを作成

```bash
curl -s http://localhost:8080/issue/offer | jq .
```

レスポンスには以下が含まれます:
- `offer`: JSON credential offer
- `scheme`: walletが消費できる`openid-credential-offer://?...`

### 3) Pre-authorized codeをaccess tokenに交換

offer JSONから`pre-authorized_code`を取得して呼び出します:

```bash
curl -s -X POST http://localhost:8080/issue/token \
  -H 'content-type: application/x-www-form-urlencoded' \
  --data-urlencode 'grant_type=urn:ietf:params:oauth:grant-type:pre-authorized_code' \
  --data-urlencode 'pre-authorized_code=REPLACE_ME' | jq .
```

### 4) VCを発行 (jwt_vc_json)

ステップ3から`access_token`を取得して呼び出します:

```bash
curl -s -X POST http://localhost:8080/issue/credentials \
  -H 'content-type: application/json' \
  -H "authorization: Bearer REPLACE_ME" \
  -d '{
    "format": "jwt_vc_json",
    "credential_definition": { "type": ["VerifiableCredential", "MyCredential"] },
    "proof": { "proof_type": "jwt", "jwt": "REPLACE_WITH_WALLET_PROOF_JWT" }
  }' | jq .
```

注意: 実際のwalletは有効な`proof.jwt`を生成する必要があります。このサーバーは`@trustknots/vcknots`の発行ロジックを使用して検証します。
