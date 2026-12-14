# Text Analyzer

Um analisador de texto minimalista com interface dark mode, desenvolvido para contar caracteres, palavras, linhas e fornecer métricas detalhadas sobre seu texto.

## 🚀 Funcionalidades

- **Contagem de caracteres** em tempo real
- **Contagem de palavras** automaticamente
- **Contagem de linhas** do texto
- **Limite de caracteres** configurável (padrão: 500)
- **Relatório detalhado** com:
  - Caracteres restantes
  - Palavras únicas
  - Média de caracteres por palavra
- **Indicador visual de status** (Disponível / Limite atingido)
- **Interface dark mode** minimalista e responsiva

## 🎨 Design

Interface desenvolvida seguindo especificação visual de dark mode:

- Paleta de cores: preto absoluto, grafite, verde de destaque
- Container principal com borda discreta
- Cartões em tons de cinza
- Tipografia branca e secundária em cinza
- Responsivo para desktop, tablet e mobile

## 🛠️ Tecnologias

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização com variáveis CSS e Flexbox/Grid
- **JavaScript (Vanilla)** - Lógica de análise de texto

## 📦 Como usar

1. Clone o repositório:
```bash
git clone https://github.com/T4vinh0h/Text-Analyzer.git
```

2. Navegue até o diretório:
```bash
cd Text-Analyzer
```

3. Abra o arquivo `content/index.html` no navegador

Ou utilize um servidor local:
```bash
# Com Python
python -m http.server 8000

# Com Node.js (http-server)
npx http-server
```

## 📄 Estrutura do Projeto

```
Text-Analyzer/
├── content/
│   ├── index.html      # Estrutura HTML
│   ├── style.css       # Estilos CSS
│   └── script/
│       └── script.js   # Lógica JavaScript
├── LICENSE
└── README.md
```

## 🎯 Como Funciona

1. Digite ou cole seu texto na área de escrita
2. As estatísticas são atualizadas em tempo real
3. O indicador de status mostra:
   - **Disponível** (verde): quando abaixo do limite
   - **Limite atingido** (vermelho): quando ultrapassa 500 caracteres
4. O relatório detalhado exibe métricas adicionais

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido por [TavDev](https://github.com/T4vinh0h)
