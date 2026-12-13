# Tirar os botões de inscrição

## O que muda
Todos os botões que levam ao formulário de inscrição saem do site:
1. **Topo da página (barra fixa)**: sai o botão "Inscrição".
2. **Abertura**: sai "Garantir minha inscrição"; fica só "Conhecer a programação".
3. **Credenciamento**: sai o botão no fim da seção; os textos sobre o que o credenciamento garante continuam.
4. **Celular**: sai a barra fixa "Garantir minha inscrição" que aparece ao rolar a página.

Nada mais muda.

## Detalhes técnicos
- Em src/routes/index.tsx: remover o link FORM do Nav, do hero e da seção Credenciamento, o componente StickyCta e a constante FORM.
- O rodapé pode perder o espaço extra embaixo no celular (pb-24), que só existia por causa da barra fixa.
