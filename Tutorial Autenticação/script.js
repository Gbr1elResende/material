// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== MENU LATERAL ==========
    const sidebar = document.getElementById('sidebar');
    const openSidebarBtn = document.getElementById('openSidebar');
    const closeSidebarBtn = document.getElementById('closeSidebar');
    const menuLinks = document.querySelectorAll('.sidebar-menu a');

    // Abrir menu lateral
    openSidebarBtn.addEventListener('click', function() {
        sidebar.classList.add('active');
    });

    // Fechar menu lateral
    closeSidebarBtn.addEventListener('click', function() {
        sidebar.classList.remove('active');
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', function(e) {
        if (!sidebar.contains(e.target) && !openSidebarBtn.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    });

    // Fechar menu ao clicar em um link
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            sidebar.classList.remove('active');
        });
    });

    // ========== NAVEGAÇÃO E HIGHLIGHT ==========
    
    // Função para atualizar o link ativo no menu
    function updateActiveLink() {
        const sections = document.querySelectorAll('.section, .subsection');
        const scrollPosition = window.scrollY + 150;

        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        menuLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === currentSection) {
                link.classList.add('active');
            }
        });
    }

    // Atualiza o link ativo ao rolar a página
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink(); // Chama uma vez ao carregar

    // ========== BARRA DE PROGRESSO ==========
    
    function updateProgressBar() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;
        
        document.getElementById('progressBar').style.width = progress + '%';
    }

    window.addEventListener('scroll', updateProgressBar);
    updateProgressBar(); // Chama uma vez ao carregar

    // ========== SMOOTH SCROLL ==========
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== COPIAR CÓDIGO ==========
    
    window.copyCode = function(button) {
        // Encontra o bloco de código correspondente
        const codeBlock = button.closest('.code-block');
        const codeElement = codeBlock.querySelector('code');
        const codeText = codeElement.textContent;

        // Copia para a área de transferência
        navigator.clipboard.writeText(codeText).then(function() {
            // Feedback visual
            const originalText = button.textContent;
            button.textContent = '✓ Copiado!';
            button.classList.add('copied');

            // Restaura o texto original após 2 segundos
            setTimeout(function() {
                button.textContent = originalText;
                button.classList.remove('copied');
            }, 2000);
        }).catch(function(err) {
            console.error('Erro ao copiar código:', err);
            button.textContent = '✗ Erro';
            
            setTimeout(function() {
                button.textContent = 'Copiar';
            }, 2000);
        });
    };

    // ========== SYNTAX HIGHLIGHTING BÁSICO ==========
    
    function highlightCode() {
        const codeBlocks = document.querySelectorAll('code[class*="language-"]');
        
        codeBlocks.forEach(block => {
            const language = block.className.match(/language-(\w+)/)?.[1];
            
            if (language === 'dart') {
                highlightDart(block);
            } else if (language === 'yaml') {
                highlightYaml(block);
            } else if (language === 'bash') {
                highlightBash(block);
            } else if (language === 'javascript') {
                highlightJavaScript(block);
            }
        });
    }

    function highlightDart(block) {
        let html = block.innerHTML;
        
        // Comentários
        html = html.replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>');
        
        // Strings
        html = html.replace(/('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g, '<span class="string">$1</span>');
        
        // Palavras-chave
        const keywords = ['import', 'class', 'extends', 'implements', 'with', 'abstract', 
                         'final', 'const', 'var', 'void', 'async', 'await', 'return',
                         'if', 'else', 'for', 'while', 'switch', 'case', 'break', 'continue',
                         'try', 'catch', 'finally', 'throw', 'new', 'this', 'super',
                         'static', 'enum', 'typedef', 'library', 'part', 'as', 'show', 'hide'];
        
        keywords.forEach(keyword => {
            const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
            html = html.replace(regex, '<span class="keyword">$1</span>');
        });
        
        // Números
        html = html.replace(/\b(\d+\.?\d*)\b/g, '<span class="number">$1</span>');
        
        block.innerHTML = html;
    }

    function highlightYaml(block) {
        let html = block.innerHTML;
        
        // Comentários
        html = html.replace(/(#.*$)/gm, '<span class="comment">$1</span>');
        
        // Chaves
        html = html.replace(/^(\s*)([a-zA-Z_][\w]*:)/gm, '$1<span class="keyword">$2</span>');
        
        // Strings
        html = html.replace(/('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g, '<span class="string">$1</span>');
        
        block.innerHTML = html;
    }

    function highlightBash(block) {
        let html = block.innerHTML;
        
        // Comandos
        html = html.replace(/^(\$\s*)(.+)$/gm, '$1<span class="keyword">$2</span>');
        
        block.innerHTML = html;
    }

    function highlightJavaScript(block) {
        let html = block.innerHTML;
        
        // Comentários
        html = html.replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>');
        html = html.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="comment">$1</span>');
        
        // Strings
        html = html.replace(/('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)/g, '<span class="string">$1</span>');
        
        // Palavras-chave
        const keywords = ['function', 'const', 'let', 'var', 'if', 'else', 'for', 'while',
                         'return', 'break', 'continue', 'switch', 'case', 'default',
                         'try', 'catch', 'finally', 'throw', 'new', 'this', 'class',
                         'extends', 'import', 'export', 'from', 'async', 'await'];
        
        keywords.forEach(keyword => {
            const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
            html = html.replace(regex, '<span class="keyword">$1</span>');
        });
        
        block.innerHTML = html;
    }

    // Aplica o highlight
    highlightCode();

    // ========== ANIMAÇÃO DE ENTRADA ==========
    
    const observerOptions = {
        threshold: 0.01, // Reduzido para detectar mais cedo
        rootMargin: '0px 0px 0px 0px' // Removido margin negativo
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observa as seções para animação
    document.querySelectorAll('.section').forEach(section => {
        // Inicia visível para evitar problemas
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        // Comentado para evitar problemas de renderização
        // observer.observe(section);
    });

    // ========== ATALHOS DE TECLADO ==========
    
    document.addEventListener('keydown', function(e) {
        // Esc para fechar o menu lateral
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
        
        // Ctrl/Cmd + K para abrir o menu
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            sidebar.classList.toggle('active');
        }
    });

    // ========== TOOLTIP PARA BOTÕES ==========
    
    const buttons = document.querySelectorAll('button[title], a[title]');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            const title = this.getAttribute('title');
            if (title) {
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = title;
                tooltip.style.cssText = `
                    position: absolute;
                    background: #1f2937;
                    color: white;
                    padding: 0.5rem 0.75rem;
                    border-radius: 4px;
                    font-size: 0.875rem;
                    pointer-events: none;
                    z-index: 1000;
                    white-space: nowrap;
                `;
                document.body.appendChild(tooltip);
                
                const rect = this.getBoundingClientRect();
                tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
                tooltip.style.top = rect.bottom + 8 + 'px';
                
                this._tooltip = tooltip;
            }
        });
        
        button.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                this._tooltip.remove();
                this._tooltip = null;
            }
        });
    });

    // ========== IMPRESSÃO ==========
    
    window.addEventListener('beforeprint', function() {
        // Expande todas as seções antes de imprimir
        sidebar.classList.remove('active');
    });

    // ========== MENSAGEM DE BOAS-VINDAS ==========
    
    console.log('%c🎓 Tutorial Flutter + Firebase', 'font-size: 20px; font-weight: bold; color: #2563eb;');
    console.log('%cBem-vindo ao tutorial interativo!', 'font-size: 14px; color: #059669;');
    console.log('%cDica: Use Ctrl+K (ou Cmd+K no Mac) para abrir/fechar o menu', 'font-size: 12px; color: #6b7280;');

    // ========== SALVAR PROGRESSO (LocalStorage) ==========
    
    function saveProgress() {
        const scrollPosition = window.scrollY;
        localStorage.setItem('tutorialProgress', scrollPosition);
    }

    function loadProgress() {
        const savedPosition = localStorage.getItem('tutorialProgress');
        if (savedPosition) {
            window.scrollTo(0, parseInt(savedPosition));
        }
    }

    // Carrega o progresso salvo
    loadProgress();

    // Salva o progresso ao rolar
    let saveTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(saveProgress, 1000);
    });

    // ========== MODO ESCURO (Opcional - Descomente para ativar) ==========
    
    /*
    const darkModeToggle = document.createElement('button');
    darkModeToggle.innerHTML = '🌙';
    darkModeToggle.style.cssText = `
        position: fixed;
        right: 1rem;
        bottom: 1rem;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: #1f2937;
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 150;
    `;
    document.body.appendChild(darkModeToggle);

    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        this.innerHTML = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    });
    */

});