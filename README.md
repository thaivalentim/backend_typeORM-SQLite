# Entrequadros

Entrequadros é uma aplicação web para explorar um catálogo de heróis, ler suas histórias em quadrinhos e montar uma equipe no Quartel. Desenvolvido como projeto de estudo, combina uma interface em React e Vite com uma API REST em Express, autenticação com JWT e persistência em SQLite via TypeORM.

## Como executar localmente

Use **Node.js 22.12 ou superior** com npm. O projeto recomenda a versão 22, indicada no `.nvmrc`. Execute os comandos na raiz do repositório, onde estão `package.json` e `package-lock.json`.

### 1. Prepare o Node.js

Se você já tem uma versão compatível do Node.js e do npm, siga para o passo 2.

**Windows (PowerShell)**

Se ainda precisar instalar o Node.js, use o WinGet e reabra o PowerShell. O instalador inclui o npm.

```powershell
winget install --id OpenJS.NodeJS.22 --exact --source winget
```

Se o WinGet estiver indisponível, use o instalador do Node.js 22 para Windows. [Downloads oficiais do Node.js](https://nodejs.org/en/download)

**Linux (Bash)**

Se ainda precisar instalar o Node.js, use o `nvm`. Caso ele ainda não esteja disponível no seu terminal, instale-o primeiro. [Guia oficial do nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

```bash
curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
source ~/.bashrc
command -v nvm
```

Na raiz do repositório, instale e selecione a versão indicada no `.nvmrc`.

```bash
nvm install
nvm use
```

### 2. Instale as dependências

O `npm ci` instala as dependências da API e da interface conforme o lockfile compartilhado.

**Windows (PowerShell)**

```powershell
node --version
npm.cmd --version
npm.cmd ci
```

**Linux (Bash)**

```bash
node --version
npm --version
npm ci
```

### 3. Configure a API

A API usa a variável `JWT_SECRET` para autenticação. Os comandos abaixo geram uma chave aleatória de 256 bits e criam `apps/api/.env` somente se o arquivo ainda não existir. Se já tiver esse arquivo, confira se ele contém uma chave configurada. [Modelo de arquivo de ambiente](apps/api/.env.example)

Se você tem uma instalação anterior com o banco e o `.env` na raiz, copie `heroes.sqlite` para `apps/api/data/` e reutilize a chave em `apps/api/.env`. Faça isso antes de executar os comandos abaixo e apenas se os arquivos de destino ainda não existirem.

**Windows (PowerShell)**

```powershell
if (-not (Test-Path -LiteralPath 'apps/api/.env')) {
    $jwtSecret = node -p "require('node:crypto').randomBytes(32).toString('hex')"
    if ($LASTEXITCODE -ne 0) { throw 'Falha ao gerar JWT_SECRET.' }
    "JWT_SECRET=$jwtSecret" | Set-Content -LiteralPath 'apps/api/.env' -Encoding ascii
}
```

**Linux (Bash)**

```bash
if [ ! -e apps/api/.env ]; then
  jwt_secret=$(node -p "require('node:crypto').randomBytes(32).toString('hex')") &&
    printf 'JWT_SECRET=%s\n' "$jwt_secret" > apps/api/.env
fi
```

### 4. Inicie a API e a interface

Abra dois terminais na raiz do repositório. Se usar `nvm`, execute `nvm use` em cada um.

| Terminal | Windows (PowerShell) | Linux (Bash) | Endereço padrão |
| --- | --- | --- | --- |
| 1 · API | `npm.cmd run dev:api` | `npm run dev:api` | `http://localhost:3001` |
| 2 · Interface | `npm.cmd run dev:web` | `npm run dev:web` | `http://localhost:5173` |

Inicie a API no primeiro terminal e mantenha-o aberto. Depois, inicie a interface no segundo e abra o endereço exibido pelo Vite. A página inicial, o catálogo e as fichas públicas funcionam com a interface sozinha. Criar conta, entrar e gerenciar a equipe requerem a API.

Na primeira execução, a API cria o banco em `apps/api/data/heroes.sqlite` se ele ainda não existir. Para iniciar a API sem reinício automático, use `npm.cmd start` no Windows ou `npm start` no Linux.

### Executar apenas a interface

Para instalar somente as dependências da interface, use `npm.cmd install -w @heroes/web` no Windows ou `npm install -w @heroes/web` no Linux. Em seguida, rode o comando da interface do passo 4.

## Estrutura e documentação

A raiz reúne os scripts e o lockfile dos dois workspaces npm.

| Pasta | Responsabilidade | Documentação |
| --- | --- | --- |
| `apps/web/` | Interface, catálogo, fichas em quadrinhos e Quartel | [Frontend](apps/web/README.md) · [Estudo de identidade visual](apps/web/public/entrequadros/) |
| `apps/api/` | Autenticação, gerenciamento de equipes e persistência | [API e endpoints](apps/api/README.md) · [Arquitetura técnica](apps/api/ARQUITETURA_TECNICA.md) |
