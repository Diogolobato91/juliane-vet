# Dra. Juliane Santos — Médica Veterinária Domiciliar

Landing page de alta conversão desenvolvida para a **Dra. Juliane Santos**, médica veterinária especializada em atendimento domiciliar para cães, gatos e pets não convencionais.

🔗 **Site em Produção:** [juliane-vet.vercel.app](https://juliane-vet.vercel.app)

---

## Visão do Projeto

A maior parte do tráfego de atendimento veterinário domiciliar vem de dispositivos móveis (WhatsApp e Instagram). Por isso, a página foi projetada com foco em **Mobile-First**, **carregamento instantâneo** e **clareza na jornada de conversão**, permitindo que o tutor conheça a profissional, visualize o estilo de atendimento e inicie o agendamento pelo WhatsApp em poucos segundos.

### Principais Decisões de Design & Engenharia
- **Zero Emojis:** Substituição integral por ícones vetoriais SVG (`lucide-react`), reforçando a sobriedade e a autoridade médica.
- **Identidade Visual Fiel:** Paleta institucional e tipografia clássica aplicadas diretamente nos tokens do Tailwind CSS.
- **Animações Leves (60 FPS):** *Scroll reveal* progressivo via `IntersectionObserver` (`RevealOnScroll`) e carrossel contínuo infinito em CSS puro (`RollingGallery`), sem bibliotecas pesadas de animação.
- **Conversão Contextual (CRO):** Cada serviço e chamada para ação gera um link direto para o WhatsApp `(91) 8226-1760` com mensagem pré-preenchida de acordo com o contexto.

---

## Identidade Visual & Design System

| Token | Cor / Fonte | Aplicação |
| :--- | :--- | :--- |
| **Primária** | `#7b2cbf` (Roxo Institucional) | Títulos, botões principais, destaques e rodapé |
| **Secundária** | `#7e8a8c` (Cinza Ardósia) | Textos de apoio e bordas sutis |
| **Acento Saúde** | `#b5b995` (Verde Sálvia) | Destaques de bem-estar e ícones |
| **Neutro Quente** | `#a79680` (Areia / Taupe) | Molduras da galeria e elementos de apoio |
| **Superfície** | `#faf9f6` (Porcelana) | Fundo principal da página |
| **Títulos** | `Cinzel` / `Cinzel Decorative` | Cabeçalhos e identidade da marca |
| **Corpo & UI** | `Lora` / `Plus Jakarta Sans` | Leitura editorial e botões no mobile |

---

## Estrutura da Página

1. **Apresentação (Hero):** Foto da Dra. Juliane ao lado da proposta de valor e CTAs diretos (*Conheça os serviços* e *Fale pelo WhatsApp*).
2. **Galeria de Atendimentos:** Carrossel contínuo infinito (`RollingGallery`) preparado para exibição de fotos reais dos atendimentos no lar.
3. **Serviços:** Grade unificada com os 6 pilares de atendimento e consulta direta via WhatsApp por especialidade.
4. **Benefícios do Atendimento Domiciliar:** 3 pontos objetivos sobre conforto, atenção individualizada e orientação ao tutor.
5. **Como Funciona:** Fluxo simples em 4 passos, do primeiro contato à visita em casa.
6. **Chamada para Contato & Rodapé:** Banner de conversão final, rodapé institucional e botão flutuante de WhatsApp.

---

## Stack & Performance

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Lucide React** (ícones vetoriais)
- **Build de Produção:** ~`54.5 kB` JS e ~`6.5 kB` CSS (gzip)

---

## Como Executar Localmente

```bash
# 1. Clonar o repositório
git clone https://github.com/Diogolobato91/juliane-vet.git

# 2. Instalar dependências
npm install

# 3. Iniciar servidor de desenvolvimento
npm run dev

# 4. Gerar build de produção
npm run build
```
