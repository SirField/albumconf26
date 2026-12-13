# Contagem regressiva para o segundo dia (13/12 às 09h)

## O que muda
A contagem regressiva do início da página passa a mirar o próximo dia da conferência, sempre no horário de Brasília:

1. **Antes de 12/12 às 09h**: conta até o primeiro dia (como já é hoje).
2. **12/12, das 09h às 21h**: mostra "A conferência está acontecendo agora!".
3. **De 12/12 às 21h até 13/12 às 09h** (agora): volta a contar, com o texto "O 2º dia começa em" acima dos números (dias, horas, min, seg).
4. **13/12, das 09h às 21h**: mostra "A conferência está acontecendo agora!".
5. **Depois de 13/12 às 21h**: mostra "A conferência terminou. Obrigado pela presença!".

Nada mais no site muda: botões, artes, presenças, local e contato ficam iguais.

## Detalhes técnicos
- Em src/routes/index.tsx, trocar a constante START por uma lista de dias: [início 09h, fim 21h] em -03:00 para 12/12 e 13/12.
- useCountdown escolhe o estado pelo horário atual: próximo início futuro (com rótulo "1º dia"/"2º dia"), ao vivo ou encerrado.
- Teste pequeno da regra de escolha do estado em src/test, com os horários acima.
