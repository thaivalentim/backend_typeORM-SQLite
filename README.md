# Sistema de heróis

Repositório de estudo para desenvolver uma aplicação web completa a partir da API existente de cadastro e gerenciamento de heróis.

## Organização

```text
apps/
  api/                 API Express, regras de negócio e acesso ao SQLite
    data/              Banco local gerado pela API (não versionado)
    web/               Interface do Esquadrão em React + Vite
package.json           Comandos e configuração dos npm workspaces
package-lock.json      Dependências de todos os workspaces
```

Cada aplicação tem seu próprio `package.json`. O da raiz reúne os workspaces e oferece comandos comuns. A página inicial apresenta uma prévia demonstrativa antes do login. O cadastro e a consulta de heróis usam os registros da conta na API.

Não há pasta `packages/shared` por enquanto. Ela só será útil se surgir código realmente compartilhado entre API e interface; o formato das respostas HTTP já serve como contrato inicial.

## Instalar as dependências

Requer Node.js 22.12 ou mais recente e npm. O arquivo `.nvmrc` recomenda a versão 22. `nvm` é uma ferramenta separada: se o comando `nvm` não existir no seu Bash, instale-o primeiro seguindo o [procedimento oficial](https://github.com/nvm-sh/nvm#installing-and-updating):

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
source ~/.bashrc
command -v nvm
```

Depois, execute na raiz do repositório:

```bash
nvm install
nvm use
node --version
```

Sem `nvm`, instale uma versão compatível pelo site oficial do Node.js e confirme com `node --version`. Para começar apenas com a interface, execute:

```bash
npm install -w @heroes/web
```

`-w` escolhe o workspace web. Quando quiser instalar também as dependências da API, execute `npm install` na raiz. O lockfile compartilhado já registra os dois workspaces.

## Executar o frontend

```bash
npm run dev:web
```

Abra o endereço mostrado pelo Vite no terminal, normalmente `http://localhost:5173`. A capa e a prévia funcionam sozinhas. Para criar uma conta, entrar, cadastrar e consultar heróis, inicie a API em outro terminal. Veja [como os arquivos da interface se conectam](apps/web/README.md).

## Executar a API

```bash
cp apps/api/.env.example apps/api/.env
# Defina JWT_SECRET em apps/api/.env
npm run dev:api
```

A API responde em `http://localhost:3001`. O comando `npm start` executa a API sem reinício automático. O banco é criado em `apps/api/data/heroes.sqlite`, independentemente da pasta de onde o servidor for iniciado.

Se você já tinha um banco em `heroes.sqlite` na raiz do projeto, mova esse arquivo para `apps/api/data/heroes.sqlite` antes de iniciar a API. Se você tinha um `.env` na raiz, copie seu `JWT_SECRET` para `apps/api/.env`.

A [documentação da API](apps/api/README.md) descreve as rotas atuais.
