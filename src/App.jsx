import { useState, useEffect } from 'react'
import { Button, Title, Label, Tag, Text, Test } from './lib'
import { Moon, Sun, Copy, Check } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import './App.css';

// Component registry with metadata
const COMPONENTS = {
  blick: [
    {
      id: 'label-blick',
      name: 'Label',
      variants: [
        { 
          label: 'Base', 
          code: `<Label>
  Donnez votre avis!
</Label>`, 
          component: <Label>Donnez votre avis!</Label> 
        }
      ]
    },
    {
      id: 'tag-blick',
      name: 'Tag',
      variants: [
        { 
          label: 'Base', 
          code: `<Tag>
  News
</Tag>`, 
          component: <Tag>News</Tag> 
        },
        { 
          label: 'Sport', 
          code: `<Tag 
  style={{ backgroundColor: "var(--color-fill-sport)" }}
>
  Sport
</Tag>`, 
          component: <Tag style={{ backgroundColor: 'var(--color-fill-sport)' }}>Sport</Tag> 
        }
      ]
    },
    {
      id: 'title-blick',
      name: 'Title',
      variants: [
        { 
          label: 'H1', 
          code: `<Title level={1}>
  Grand titre ici
</Title>`, 
          component: <Title level={1}>Grand titre ici</Title> 
        },
        { 
          label: 'H2', 
          code: `<Title level={2}>
  Normal titre ici
</Title>`, 
          component: <Title level={2}>Normal titre ici</Title> 
        }
      ]
    },
    {
      id: 'text-blick',
      name: 'Text',
      variants: [
        { 
          label: 'Base', 
          code: `<Text>
  Lorem ipsum dolor sit amet...
</Text>`, 
          component: <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit.</Text> 
        }
      ]
    },
    { 
      id: 'button-blick',
      name: 'Button',
      variants: [
        { 
          label: 'Normal', 
          code: `<Button onClick={() => alert("Click")}>
  Click Me
</Button>`, 
          component: <Button onClick={() => alert('Click')}>Click Me</Button> 
        },
        { 
          label: 'Disabled', 
          code: `<Button disabled>
  Disabled
</Button>`, 
          component: <Button disabled>Disabled</Button> 
        }
      ]
    },
    {
      id: 'test-blick',
      name: 'Test',
      variants: [
        { 
          label: 'Square', 
          code: '<Test />', 
          component: <Test /> 
        }
      ]
    }
  ],
  pme: [
    {
      id: 'label-pme',
      name: 'Label',
      variants: [
        { 
          label: 'Base', 
          code: `<Label brand="pme">
  Donnez votre avis!
</Label>`, 
          component: <Label brand="pme">Donnez votre avis!</Label>
        }
      ]
    },
    {
      id: 'tag-pme',
      name: 'Tag',
      variants: [
        { 
          label: 'Base', 
          code: `<Tag brand="pme">
  News
</Tag>`, 
          component: <Tag brand="pme">News</Tag>
        }
      ]
    },
    {
      id: 'title-pme',
      name: 'Title',
      variants: [
        { 
          label: 'H1', 
          code: `<Title level={1} brand="pme">
  Grand titre ici
</Title>`, 
          component: <Title level={1} brand="pme">Grand titre ici</Title>
        },
        { 
          label: 'H2', 
          code: `<Title level={2} brand="pme">
  Normal titre ici
</Title>`, 
          component: <Title level={2} brand="pme">Normal titre ici</Title>
        }
      ]
    },
    {
      id: 'text-pme',
      name: 'Text',
      variants: [
        { 
          label: 'Base', 
          code: `<Text brand="pme">
  Lorem ipsum dolor sit amet...
</Text>`, 
          component: <Text brand="pme">Lorem ipsum dolor sit amet consectetur adipisicing elit.</Text>
        }
      ]
    },
    {
      id: 'button-pme',
      name: 'Button',
      variants: [
        { 
          label: 'Normal', 
          code: `<Button brand="pme" onClick={() => console.log("Click")}>
  Click Me
</Button>`, 
          component: <Button brand="pme" onClick={() => console.log('Click')}>Click Me</Button> 
        },
        { 
          label: 'Disabled', 
          code: `<Button brand="pme" disabled>
  Disabled
</Button>`, 
          component: <Button brand="pme" disabled>Disabled</Button> 
        }
      ]
    },
    {
      id: 'test-pme',
      name: 'Test',
      variants: [
        { 
          label: 'Square', 
          code: '<Test brand="pme" />', 
          component: <Test brand="pme" /> 
        }
      ]
    }
  ]
};

// Copy Button Component with Confetti Effect
const CopyButton = ({ code }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  };

  return (
    <button 
      className={`copy-button ${isCopied ? 'copied' : ''}`} 
      onClick={handleCopy}
      aria-label="Copy code"
    >
      {isCopied ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
};

function App() {
  const [brand, setBrand] = useState('blick');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState('label-blick');

  useEffect(() => {
    const checkHash = () => {
      const isDark = window.location.hash.includes('theme=dark');
      setIsDarkMode(isDark);
      if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    };
    
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  useEffect(() => {
    // When brand changes, try to keep the same component type selected
    const currentComponentName = selectedComponent.split('-')[0]; // e.g., 'label' from 'label-blick'
    const matchingComponent = COMPONENTS[brand].find(c => c.id.startsWith(currentComponentName));
    
    if (matchingComponent) {
      setSelectedComponent(matchingComponent.id);
    } else {
      // Fallback to first component if no match found
      const firstComponent = COMPONENTS[brand][0];
      if (firstComponent) {
        setSelectedComponent(firstComponent.id);
      }
    }
  }, [brand]);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      window.location.hash = '';
    } else {
      window.location.hash = 'theme=dark';
    }
  };

  const currentComponents = COMPONENTS[brand];
  const currentComponent = currentComponents.find(c => c.id === selectedComponent);

  return (
    <div className="app-container">
      <header>
        <h1>RMS UI Library</h1>
        <div className="controls">
          <div className="brand-switcher">
            <label>
              <input
                type="radio"
                name="brand"
                value="blick"
                checked={brand === 'blick'}
                onChange={(e) => setBrand(e.target.value)}
              />
              Blick
            </label>
            <label>
              <input
                type="radio"
                name="brand"
                value="pme"
                checked={brand === 'pme'}
                onChange={(e) => setBrand(e.target.value)}
              />
              PME
            </label>
          </div>
          <button onClick={toggleDarkMode} className="theme-toggle" aria-label="Toggle dark mode">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <h3>Components</h3>
          <nav>
            {currentComponents.map(comp => (
              <button
                key={comp.id}
                className={`sidebar-item ${selectedComponent === comp.id ? 'active' : ''}`}
                onClick={() => setSelectedComponent(comp.id)}
              >
                {comp.name}
              </button>
            ))}
          </nav>
        </aside>

        <main className="content">
          {currentComponent && (
            <div className="component-detail">
              <h2>{currentComponent.name}</h2>
              
              {currentComponent.variants.map((variant, idx) => (
                <div key={idx} className="variant-section">
                  <h3>{variant.label}</h3>
                  
                  <div className="variant-preview">
                    {variant.component}
                  </div>

                  <div className="variant-code">
                    <SyntaxHighlighter
                      language="jsx"
                      style={{
                        'code[class*="language-"]': {
                          color: 'var(--color-text-default, #1a1a1a)',
                          fontFamily: 'ui-monospace, Monaco, Menlo, "Ubuntu Mono", Consolas, monospace',
                        },
                        'pre[class*="language-"]': {
                          fontFamily: 'ui-monospace, Monaco, Menlo, "Ubuntu Mono", Consolas, monospace',
                        },
                        'comment': { color: '#6a737d' },
                        'prolog': { color: '#6a737d' },
                        'doctype': { color: '#6a737d' },
                        'cdata': { color: '#6a737d' },
                        'punctuation': { color: 'var(--color-text-default, #24292e)' },
                        'property': { color: '#005cc5' },
                        'tag': { color: '#22863a' },
                        'boolean': { color: '#005cc5' },
                        'number': { color: '#005cc5' },
                        'constant': { color: '#005cc5' },
                        'symbol': { color: '#005cc5' },
                        'deleted': { color: '#b31d28' },
                        'selector': { color: '#6f42c1' },
                        'attr-name': { color: '#005cc5' },
                        'string': { color: '#032f62' },
                        'char': { color: '#032f62' },
                        'builtin': { color: '#005cc5' },
                        'inserted': { color: '#22863a' },
                        'operator': { color: '#d73a49' },
                        'entity': { color: '#6f42c1' },
                        'url': { color: '#032f62' },
                        'variable': { color: '#e36209' },
                        'atrule': { color: '#005cc5' },
                        'attr-value': { color: '#032f62' },
                        'function': { color: '#6f42c1' },
                        'class-name': { color: '#6f42c1' },
                        'keyword': { color: '#d73a49' },
                        'regex': { color: '#032f62' },
                        'important': { color: '#d73a49', fontWeight: 'bold' },
                      }}
                      showLineNumbers={true}
                      customStyle={{
                        margin: 0,
                        padding: '1rem',
                        paddingRight: '3rem',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontFamily: 'ui-monospace, Monaco, Menlo, "Ubuntu Mono", Consolas, monospace',
                        background: 'var(--color-fill-weak, #f6f8fa)'
                      }}
                      lineNumberStyle={{
                        minWidth: '1.5em',
                        paddingRight: '2em',
                        color: '#0b70d5ff',
                        userSelect: 'none'
                      }}
                    >
                      {variant.code}
                    </SyntaxHighlighter>
                    <CopyButton code={variant.code} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
