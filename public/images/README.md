# Imagens do site

Todo o site está usando placeholders (`PlaceholderImage`, em
`src/components/ui/PlaceholderImage.tsx`) no lugar de fotos reais.

Para substituir por fotos reais do restaurante:

1. Adicione os arquivos otimizados (WebP/AVIF) nesta pasta, organizados por
   seção, por exemplo:
   - `images/hero/entardecer.webp`
   - `images/gastronomia/pizza.webp`
   - `images/galeria/jardim-1.webp`
2. No componente da seção correspondente, troque `<PlaceholderImage ... />`
   por `<Image src="/images/..." alt="..." fill className="object-cover" />`
   usando o componente `Image` do `next/image`.
3. Prefira fotos verticais para retratos de prato/mesa e horizontais para
   ambiente/fachada, mantendo o enquadramento original sem cortar pratos,
   rostos, logo ou arranjos de mesa.

Ordem de prioridade sugerida para fotografar/enviar:
1. Ambiente do restaurante à noite
2. Fachada e jardim externo
3. Pratos assinatura
4. Pizzas
5. Vinhos e coquetéis
6. Chef e equipe
7. Detalhes de mesa
8. Eventos especiais
