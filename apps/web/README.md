# Entrequadros Web

Interface em React e Vite para consultar fichas em quadrinhos e montar uma equipe de heróis.

## Desenvolvimento

Na raiz do repositório, instale as dependências e inicie o Vite com Node.js 22.12 ou mais recente.

```bash
npm install
npm run dev:web
```

Abra o endereço indicado pelo Vite, normalmente `http://localhost:5173`. A página inicial, o catálogo e as fichas públicas funcionam sem a API. Para criar uma conta, entrar ou gerenciar sua equipe, inicie a API em outro terminal. [Configuração da API](../api/README.md)

O Vite encaminha `/api` para `http://127.0.0.1:3001`. Use `VITE_API_URL` para configurar outro endereço, incluindo o caminho `/api`.

## Identidade visual

Com o Vite em execução, abra `/entrequadros/index.html` para consultar o estudo de marca, comparar as três propostas e baixar os SVGs. A interface usa a proposta Composição de página com acento vermelho. [Arquivos do estudo de identidade visual](public/entrequadros/)

## Catálogo

O catálogo fica em `/equipe?aba=catalogo`, e cada ficha pública usa `/herois/<id>`.

### Adicionar um herói

1. Adicione o nome a `NOMES_VALIDOS` e use o mesmo nome como chave da ficha. [Validadores da API](../api/utils/heroValidators.js) · [Fichas](src/heroes/heroDossiers.js)
2. Defina um `id` único para a URL e preencha os dados e os quadros da ficha.
3. Salve o retrato em `public/hero-catalog-board/` e registre o arquivo e seu ponto de recorte. [Mapa de retratos](src/heroes/HeroArt.jsx) · [Créditos das imagens](IMAGE_CREDITS.md)

## Build

```bash
npm run build -w @heroes/web
npm exec -w @heroes/web -- vite preview
```

O build gera `apps/web/dist/`. Na hospedagem estática, configure o servidor para servir `index.html` nas rotas da aplicação, como `/equipe` e `/herois/<id>`.
