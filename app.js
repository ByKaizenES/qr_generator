/**
 * QR Generator Pro - Sistema de generación de códigos QR
 * Sistema completo y funcional
 */

'use strict';

// ========== CONFIGURACIÓN DE PLANTILLAS ==========
const TEMPLATES = {
    modern: {
        colorMode: 'gradient',
        gradientStart: '#667eea',
        gradientEnd: '#764ba2',
        bgColor: '#ffffff',
        dotsStyle: 'rounded',
        cornerStyle: 'extra-rounded',
        gradientType: 'linear',
        gradientAngle: 135
    },
    elegant: {
        colorMode: 'solid',
        qrColor: '#2c3e50',
        bgColor: '#ecf0f1',
        dotsStyle: 'classy',
        cornerStyle: 'classy-rounded',
        dotScale: 95
    },
    vibrant: {
        colorMode: 'gradient',
        gradientStart: '#f093fb',
        gradientEnd: '#f5576c',
        bgColor: '#ffffff',
        dotsStyle: 'smooth',
        cornerStyle: 'extra-rounded',
        gradientType: 'radial'
    },
    minimal: {
        colorMode: 'solid',
        qrColor: '#000000',
        bgColor: '#ffffff',
        dotsStyle: 'square',
        cornerStyle: 'square',
        dotScale: 100
    },
    ocean: {
        colorMode: 'gradient',
        gradientStart: '#2E3192',
        gradientEnd: '#1BFFFF',
        bgColor: '#ffffff',
        dotsStyle: 'rounded',
        cornerStyle: 'extra-rounded',
        gradientType: 'linear',
        gradientAngle: 45
    },
    sunset: {
        colorMode: 'gradient',
        gradientStart: '#FF512F',
        gradientEnd: '#F09819',
        bgColor: '#ffffff',
        dotsStyle: 'smooth',
        cornerStyle: 'classy-rounded',
        gradientType: 'diagonal',
        gradientAngle: 135
    },
    forest: {
        colorMode: 'gradient',
        gradientStart: '#134E5E',
        gradientEnd: '#71B280',
        bgColor: '#f8f9fa',
        dotsStyle: 'extra-rounded',
        cornerStyle: 'extra-rounded',
        gradientType: 'linear',
        gradientAngle: 90
    },
    royal: {
        colorMode: 'gradient',
        gradientStart: '#360033',
        gradientEnd: '#0b8793',
        bgColor: '#ffffff',
        dotsStyle: 'classy',
        cornerStyle: 'classy-rounded',
        gradientType: 'radial'
    },
    candy: {
        colorMode: 'gradient',
        gradientStart: '#D3959B',
        gradientEnd: '#BFE6BA',
        bgColor: '#ffffff',
        dotsStyle: 'dots',
        cornerStyle: 'dot',
        gradientType: 'linear',
        gradientAngle: 180
    },
    midnight: {
        colorMode: 'solid',
        qrColor: '#1a1a2e',
        bgColor: '#eaeaea',
        dotsStyle: 'extra-rounded',
        cornerStyle: 'extra-rounded',
        dotScale: 90
    },
    neon: {
        colorMode: 'gradient',
        gradientStart: '#00F260',
        gradientEnd: '#0575E6',
        bgColor: '#ffffff',
        dotsStyle: 'smooth',
        cornerStyle: 'extra-rounded',
        gradientType: 'diagonal',
        gradientAngle: 225
    },
    rose: {
        colorMode: 'gradient',
        gradientStart: '#ED4264',
        gradientEnd: '#FFEDBC',
        bgColor: '#ffffff',
        dotsStyle: 'rounded',
        cornerStyle: 'classy-rounded',
        gradientType: 'radial'
    }
};

// ========== CLASE PRINCIPAL ==========
class QRGeneratorApp {
    constructor() {
        this.qrCanvas = null;
        this.logoImage = null;
        this.currentQR = null;
        
        this.config = {
            text: 'https://tuempresa.com',
            size: 300,
            margin: 10,
            errorLevel: 'M',
            colorMode: 'solid',
            qrColor: '#000000',
            bgColor: '#ffffff',
            gradientStart: '#667eea',
            gradientEnd: '#764ba2',
            gradientType: 'linear',
            gradientAngle: 135,
            dotsStyle: 'square',
            cornerStyle: 'square',
            dotScale: 100
        };

        this.init();
    }

    init() {
        this.cacheElements();
        this.attachEvents();
        this.elements.qrText.value = this.config.text; // Inicializar textarea
        this.generateQR();
        console.log('✅ App inicializada correctamente');
    }

    cacheElements() {
        // Inputs
        this.elements = {
            qrText: document.getElementById('qr-text'),
            logoFile: document.getElementById('logo-file'),
            logoPreview: document.getElementById('logo-preview'),
            logoImg: document.getElementById('logo-img'),
            
            // Colores
            qrColor: document.getElementById('qr-color'),
            bgColor: document.getElementById('bg-color'),
            gradientStart: document.getElementById('gradient-start'),
            gradientEnd: document.getElementById('gradient-end'),
            gradientType: document.getElementById('gradient-type'),
            gradientAngle: document.getElementById('gradient-angle'),
            angleValue: document.getElementById('angle-value'),
            bgColorGradient: document.getElementById('bg-color-gradient'),
            
            // Opciones
            qrSize: document.getElementById('qr-size'),
            sizeValue: document.getElementById('size-value'),
            qrMargin: document.getElementById('qr-margin'),
            marginValue: document.getElementById('margin-value'),
            errorLevel: document.getElementById('error-level'),
            dotScale: document.getElementById('dot-scale'),
            dotScaleValue: document.getElementById('dot-scale-value'),
            
            // Canvas
            qrCanvas: document.getElementById('qr-canvas'),
            
            // Botones
            generateBtn: document.getElementById('generate-btn'),
            downloadPng: document.getElementById('download-png'),
            downloadSvg: document.getElementById('download-svg'),
            
            // Contenedores
            solidColors: document.getElementById('solid-colors'),
            gradientColors: document.getElementById('gradient-colors')
        };
    }

    attachEvents() {
        // Templates
        document.querySelectorAll('.template-btn').forEach(btn => {
            btn.addEventListener('click', () => this.applyTemplate(btn.dataset.template));
        });

        // Tabs
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchTab(tab.dataset.tab));
        });

        // Color mode
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.addEventListener('click', () => this.switchColorMode(btn.dataset.mode));
        });

        // Styles
        document.querySelectorAll('.style-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.config.dotsStyle = btn.dataset.style;
                this.generateQR();
            });
        });

        document.querySelectorAll('.corner-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.corner-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.config.cornerStyle = btn.dataset.corner;
                this.generateQR();
            });
        });

        // Text input
        this.elements.qrText.addEventListener('input', () => {
            this.config.text = this.elements.qrText.value;
            this.debounce(() => this.generateQR(), 500);
        });

        // Color inputs
        this.elements.qrColor.addEventListener('change', () => {
            this.config.qrColor = this.elements.qrColor.value;
            this.generateQR();
        });

        this.elements.bgColor.addEventListener('change', () => {
            this.config.bgColor = this.elements.bgColor.value;
            this.generateQR();
        });

        this.elements.gradientStart.addEventListener('change', () => {
            this.config.gradientStart = this.elements.gradientStart.value;
            this.generateQR();
        });

        this.elements.gradientEnd.addEventListener('change', () => {
            this.config.gradientEnd = this.elements.gradientEnd.value;
            this.generateQR();
        });

        this.elements.gradientType.addEventListener('change', () => {
            this.config.gradientType = this.elements.gradientType.value;
            this.generateQR();
        });

        this.elements.gradientAngle.addEventListener('input', () => {
            this.config.gradientAngle = parseInt(this.elements.gradientAngle.value);
            this.elements.angleValue.textContent = this.config.gradientAngle + '°';
            this.debounce(() => this.generateQR(), 300);
        });

        this.elements.bgColorGradient.addEventListener('change', () => {
            this.config.bgColor = this.elements.bgColorGradient.value;
            this.generateQR();
        });

        // Range inputs
        this.elements.qrSize.addEventListener('input', () => {
            this.config.size = parseInt(this.elements.qrSize.value);
            this.elements.sizeValue.textContent = this.config.size;
            this.debounce(() => this.generateQR(), 300);
        });

        this.elements.qrMargin.addEventListener('input', () => {
            this.config.margin = parseInt(this.elements.qrMargin.value);
            this.elements.marginValue.textContent = this.config.margin;
            this.debounce(() => this.generateQR(), 300);
        });

        this.elements.errorLevel.addEventListener('change', () => {
            this.config.errorLevel = this.elements.errorLevel.value;
            this.generateQR();
        });

        this.elements.dotScale.addEventListener('input', () => {
            this.config.dotScale = parseInt(this.elements.dotScale.value);
            this.elements.dotScaleValue.textContent = this.config.dotScale;
            this.debounce(() => this.generateQR(), 300);
        });

        // Logo
        this.elements.logoFile.addEventListener('change', (e) => this.handleLogoUpload(e));

        // Buttons
        this.elements.generateBtn.addEventListener('click', () => {
            this.elements.generateBtn.classList.add('loading');
            setTimeout(() => {
                this.generateQR();
                this.elements.generateBtn.classList.remove('loading');
            }, 300);
        });
        this.elements.downloadPng.addEventListener('click', () => this.downloadQR('png'));
        this.elements.downloadSvg.addEventListener('click', () => this.downloadQR('svg'));
    }

    applyTemplate(templateName) {
        const template = TEMPLATES[templateName];
        if (!template) return;

        // Update active template button
        document.querySelectorAll('.template-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.template === templateName);
        });

        // Apply template config
        this.config.colorMode = template.colorMode;
        this.config.dotsStyle = template.dotsStyle;
        this.config.cornerStyle = template.cornerStyle;
        this.config.dotScale = template.dotScale || 100;

        if (template.colorMode === 'gradient') {
            this.switchColorMode('gradient');
            this.config.gradientStart = template.gradientStart;
            this.config.gradientEnd = template.gradientEnd;
            this.config.gradientType = template.gradientType || 'linear';
            this.config.gradientAngle = template.gradientAngle || 135;
            this.elements.gradientStart.value = template.gradientStart;
            this.elements.gradientEnd.value = template.gradientEnd;
            this.elements.gradientType.value = this.config.gradientType;
            this.elements.gradientAngle.value = this.config.gradientAngle;
            this.elements.angleValue.textContent = this.config.gradientAngle + '°';
        } else {
            this.switchColorMode('solid');
            this.config.qrColor = template.qrColor;
            this.elements.qrColor.value = template.qrColor;
        }

        this.config.bgColor = template.bgColor;
        this.elements.bgColor.value = template.bgColor;
        this.elements.bgColorGradient.value = template.bgColor;

        // Update scale
        if (template.dotScale) {
            this.config.dotScale = template.dotScale;
            this.elements.dotScale.value = template.dotScale;
            this.elements.dotScaleValue.textContent = template.dotScale;
        }

        // Update style buttons
        document.querySelectorAll('.style-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.style === template.dotsStyle);
        });
        document.querySelectorAll('.corner-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.corner === template.cornerStyle);
        });

        this.generateQR();
    }

    switchTab(tabName) {
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.dataset.content === tabName);
        });
    }

    switchColorMode(mode) {
        this.config.colorMode = mode;
        
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });

        this.elements.solidColors.classList.toggle('hidden', mode !== 'solid');
        this.elements.gradientColors.classList.toggle('hidden', mode !== 'gradient');

        this.generateQR();
    }

    async handleLogoUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Por favor selecciona una imagen válida');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('La imagen es muy grande (máx 5MB)');
            return;
        }

        try {
            const dataUrl = await this.readFileAsDataURL(file);
            this.logoImage = dataUrl;
            this.elements.logoImg.src = dataUrl;
            this.elements.logoPreview.classList.remove('hidden');
            this.generateQR();
        } catch (error) {
            alert('Error al cargar el logo');
        }
    }

    readFileAsDataURL(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    generateQR() {
        if (!this.config.text) {
            return;
        }

        try {
            // Crear QR code - usar tipo 0 para auto-detección
            // Si hay logo, usar nivel de corrección más alto
            const errorCorrectionLevel = this.logoImage ? 'H' : this.config.errorLevel;
            
            const qr = qrcode(0, errorCorrectionLevel);
            qr.addData(this.config.text);
            qr.make();

            // Crear canvas
            const canvas = document.createElement('canvas');
            const cellSize = Math.floor(this.config.size / qr.getModuleCount());
            const margin = this.config.margin;
            
            canvas.width = this.config.size + (margin * 2);
            canvas.height = this.config.size + (margin * 2);
            
            const ctx = canvas.getContext('2d');

            // Fondo
            ctx.fillStyle = this.config.bgColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Calcular área del logo si existe
            const moduleCount = qr.getModuleCount();
            const logoSizeInModules = this.logoImage ? Math.floor(moduleCount * 0.25) : 0;
            const logoStartModule = Math.floor((moduleCount - logoSizeInModules) / 2);
            const logoEndModule = logoStartModule + logoSizeInModules;

            // Identificar esquinas de posicionamiento (position patterns)
            const isCornerPattern = (row, col) => {
                // Esquina superior izquierda
                if (row < 7 && col < 7) return 'top-left';
                // Esquina superior derecha
                if (row < 7 && col >= moduleCount - 7) return 'top-right';
                // Esquina inferior izquierda
                if (row >= moduleCount - 7 && col < 7) return 'bottom-left';
                return false;
            };

            // Dibujar QR (omitiendo el área del logo y esquinas)
            for (let row = 0; row < moduleCount; row++) {
                for (let col = 0; col < moduleCount; col++) {
                    // Si hay logo, no dibujar en el área central
                    const isLogoArea = this.logoImage && 
                        row >= logoStartModule && row < logoEndModule &&
                        col >= logoStartModule && col < logoEndModule;
                    
                    const cornerPos = isCornerPattern(row, col);
                    
                    if (qr.isDark(row, col) && !isLogoArea && !cornerPos) {
                        const x = margin + (col * cellSize);
                        const y = margin + (row * cellSize);

                        // Aplicar color o gradiente
                        if (this.config.colorMode === 'gradient') {
                            const gradient = this.createGradient(ctx, canvas.width, canvas.height);
                            ctx.fillStyle = gradient;
                        } else {
                            ctx.fillStyle = this.config.qrColor;
                        }

                        // Aplicar estilo
                        this.drawDot(ctx, x, y, cellSize, this.config.dotsStyle);
                    }
                }
            }

            // Dibujar esquinas de posicionamiento con estilo personalizado
            this.drawPositionPattern(ctx, margin, margin, cellSize, this.config.cornerStyle);
            this.drawPositionPattern(ctx, margin + (moduleCount - 7) * cellSize, margin, cellSize, this.config.cornerStyle);
            this.drawPositionPattern(ctx, margin, margin + (moduleCount - 7) * cellSize, cellSize, this.config.cornerStyle);

            // Si hay logo, dibujarlo encima
            if (this.logoImage) {
                this.drawLogo(ctx, canvas.width, canvas.height, margin, cellSize, logoSizeInModules);
            }

            // Guardar canvas actual
            this.currentQR = canvas;

            // Mostrar en contenedor
            this.elements.qrCanvas.innerHTML = '';
            this.elements.qrCanvas.appendChild(canvas);

        } catch (error) {
            console.error('Error generando QR:', error);
        }
    }

    drawLogo(ctx, canvasWidth, canvasHeight, margin, cellSize, logoSizeInModules) {
        const img = new Image();
        img.onload = () => {
            // Calcular posición y tamaño del logo
            const logoSize = logoSizeInModules * cellSize;
            const x = (canvasWidth - logoSize) / 2;
            const y = (canvasHeight - logoSize) / 2;

            // Fondo blanco redondeado para el logo
            const padding = cellSize;
            const totalSize = logoSize + padding * 2;
            const cornerRadius = totalSize * 0.15;
            
            ctx.fillStyle = this.config.bgColor;
            this.roundRect(ctx, x - padding, y - padding, totalSize, totalSize, cornerRadius);
            ctx.fill();
            
            // Sombra suave
            ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 2;
            
            // Dibujar logo con esquinas redondeadas
            ctx.save();
            this.roundRect(ctx, x, y, logoSize, logoSize, cornerRadius * 0.7);
            ctx.clip();
            ctx.drawImage(img, x, y, logoSize, logoSize);
            ctx.restore();
            
            // Quitar sombra
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
            
            // Actualizar canvas en el contenedor
            this.elements.qrCanvas.innerHTML = '';
            this.elements.qrCanvas.appendChild(this.currentQR);
        };
        img.src = this.logoImage;
    }

    createGradient(ctx, width, height) {
        let gradient;
        
        if (this.config.gradientType === 'radial') {
            gradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width/2);
        } else {
            // Linear gradients con diferentes direcciones
            let angle = this.config.gradientAngle || 135;
            const rad = (angle - 90) * Math.PI / 180;
            
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);
            
            const x1 = width / 2 - (cos * width) / 2;
            const y1 = height / 2 - (sin * height) / 2;
            const x2 = width / 2 + (cos * width) / 2;
            const y2 = height / 2 + (sin * height) / 2;
            
            gradient = ctx.createLinearGradient(x1, y1, x2, y2);
        }
        
        gradient.addColorStop(0, this.config.gradientStart);
        gradient.addColorStop(1, this.config.gradientEnd);
        
        return gradient;
    }

    drawDot(ctx, x, y, size, style) {
        const scale = (this.config.dotScale || 100) / 100;
        const scaledSize = size * scale;
        const offset = (size - scaledSize) / 2;
        
        const adjustedX = x + offset;
        const adjustedY = y + offset;
        
        switch (style) {
            case 'dots':
                ctx.beginPath();
                ctx.arc(adjustedX + scaledSize/2, adjustedY + scaledSize/2, scaledSize/2.5, 0, Math.PI * 2);
                ctx.fill();
                break;
            case 'rounded':
                this.roundRect(ctx, adjustedX, adjustedY, scaledSize, scaledSize, scaledSize * 0.3);
                ctx.fill();
                break;
            case 'extra-rounded':
                this.roundRect(ctx, adjustedX, adjustedY, scaledSize, scaledSize, scaledSize * 0.5);
                ctx.fill();
                break;
            case 'classy':
                // Estilo elegante con esquinas suavemente redondeadas
                this.roundRect(ctx, adjustedX, adjustedY, scaledSize, scaledSize, scaledSize * 0.2);
                ctx.fill();
                break;
            case 'smooth':
                // Círculos grandes y suaves
                ctx.beginPath();
                ctx.arc(adjustedX + scaledSize/2, adjustedY + scaledSize/2, scaledSize/2, 0, Math.PI * 2);
                ctx.fill();
                break;
            default: // square
                ctx.fillRect(adjustedX, adjustedY, scaledSize, scaledSize);
        }
    }

    drawPositionPattern(ctx, x, y, cellSize, style) {
        // Aplicar color o gradiente
        if (this.config.colorMode === 'gradient') {
            const gradient = this.createGradient(ctx, ctx.canvas.width, ctx.canvas.height);
            ctx.fillStyle = gradient;
        } else {
            ctx.fillStyle = this.config.qrColor;
        }

        const size = cellSize * 7;
        const innerSize = cellSize * 5;
        const centerSize = cellSize * 3;

        switch (style) {
            case 'rounded':
                // Marco exterior redondeado
                this.roundRect(ctx, x, y, size, size, cellSize * 0.8);
                ctx.fill();
                // Espacio interior
                ctx.fillStyle = this.config.bgColor;
                this.roundRect(ctx, x + cellSize, y + cellSize, innerSize, innerSize, cellSize * 0.6);
                ctx.fill();
                // Centro redondeado
                if (this.config.colorMode === 'gradient') {
                    ctx.fillStyle = this.createGradient(ctx, ctx.canvas.width, ctx.canvas.height);
                } else {
                    ctx.fillStyle = this.config.qrColor;
                }
                this.roundRect(ctx, x + cellSize * 2, y + cellSize * 2, centerSize, centerSize, cellSize * 0.5);
                ctx.fill();
                break;

            case 'extra-rounded':
                // Marco exterior muy redondeado
                this.roundRect(ctx, x, y, size, size, cellSize * 1.2);
                ctx.fill();
                // Espacio interior
                ctx.fillStyle = this.config.bgColor;
                this.roundRect(ctx, x + cellSize, y + cellSize, innerSize, innerSize, cellSize * 0.9);
                ctx.fill();
                // Centro circular
                if (this.config.colorMode === 'gradient') {
                    ctx.fillStyle = this.createGradient(ctx, ctx.canvas.width, ctx.canvas.height);
                } else {
                    ctx.fillStyle = this.config.qrColor;
                }
                ctx.beginPath();
                ctx.arc(x + size/2, y + size/2, centerSize/2, 0, Math.PI * 2);
                ctx.fill();
                break;

            case 'dot':
                // Círculos concéntricos
                ctx.beginPath();
                ctx.arc(x + size/2, y + size/2, size/2, 0, Math.PI * 2);
                ctx.fill();
                // Espacio interior
                ctx.fillStyle = this.config.bgColor;
                ctx.beginPath();
                ctx.arc(x + size/2, y + size/2, innerSize/2, 0, Math.PI * 2);
                ctx.fill();
                // Centro
                if (this.config.colorMode === 'gradient') {
                    ctx.fillStyle = this.createGradient(ctx, ctx.canvas.width, ctx.canvas.height);
                } else {
                    ctx.fillStyle = this.config.qrColor;
                }
                ctx.beginPath();
                ctx.arc(x + size/2, y + size/2, centerSize/2, 0, Math.PI * 2);
                ctx.fill();
                break;

            case 'classy-rounded':
                // Elegante con bordes suaves
                this.roundRect(ctx, x, y, size, size, cellSize * 0.6);
                ctx.fill();
                ctx.fillStyle = this.config.bgColor;
                this.roundRect(ctx, x + cellSize, y + cellSize, innerSize, innerSize, cellSize * 0.4);
                ctx.fill();
                if (this.config.colorMode === 'gradient') {
                    ctx.fillStyle = this.createGradient(ctx, ctx.canvas.width, ctx.canvas.height);
                } else {
                    ctx.fillStyle = this.config.qrColor;
                }
                this.roundRect(ctx, x + cellSize * 2, y + cellSize * 2, centerSize, centerSize, cellSize * 0.3);
                ctx.fill();
                break;

            case 'leaf':
                // Forma de hoja (redondeado asimétrico)
                ctx.save();
                ctx.translate(x + size/2, y + size/2);
                
                // Marco exterior
                this.roundRect(ctx, -size/2, -size/2, size, size, cellSize);
                ctx.fill();
                
                // Espacio interior
                ctx.fillStyle = this.config.bgColor;
                this.roundRect(ctx, -innerSize/2, -innerSize/2, innerSize, innerSize, cellSize * 0.7);
                ctx.fill();
                
                // Centro
                if (this.config.colorMode === 'gradient') {
                    ctx.fillStyle = this.createGradient(ctx, ctx.canvas.width, ctx.canvas.height);
                } else {
                    ctx.fillStyle = this.config.qrColor;
                }
                this.roundRect(ctx, -centerSize/2, -centerSize/2, centerSize, centerSize, cellSize * 0.6);
                ctx.fill();
                
                ctx.restore();
                break;

            default: // square
                // Marco exterior cuadrado
                ctx.fillRect(x, y, size, size);
                // Espacio interior
                ctx.fillStyle = this.config.bgColor;
                ctx.fillRect(x + cellSize, y + cellSize, innerSize, innerSize);
                // Centro
                if (this.config.colorMode === 'gradient') {
                    ctx.fillStyle = this.createGradient(ctx, ctx.canvas.width, ctx.canvas.height);
                } else {
                    ctx.fillStyle = this.config.qrColor;
                }
                ctx.fillRect(x + cellSize * 2, y + cellSize * 2, centerSize, centerSize);
                break;
        }
    }

    roundRect(ctx, x, y, width, height, radius) {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
    }

    downloadQR(format) {
        if (!this.currentQR) {
            return;
        }

        try {
            const link = document.createElement('a');
            link.download = `qr-code-${Date.now()}.${format}`;

            if (format === 'png') {
                link.href = this.currentQR.toDataURL('image/png');
            } else if (format === 'svg') {
                // Para SVG, convertir canvas a SVG
                const svgData = this.canvasToSVG(this.currentQR);
                const blob = new Blob([svgData], { type: 'image/svg+xml' });
                link.href = URL.createObjectURL(blob);
            }

            link.click();
        } catch (error) {
            console.error('Error descargando:', error);
        }
    }

    canvasToSVG(canvas) {
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        
        let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}">`;
        svg += `<rect width="100%" height="100%" fill="${this.config.bgColor}"/>`;
        
        // Simplificado: agregar imagen como data URL
        svg += `<image href="${canvas.toDataURL()}" width="${canvas.width}" height="${canvas.height}"/>`;
        svg += '</svg>';
        
        return svg;
    }

    debounce(func, wait) {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(func, wait);
    }
}

// ========== INICIALIZACIÓN ==========
window.addEventListener('DOMContentLoaded', () => {
    // Verificar que la librería esté cargada
    if (typeof qrcode === 'undefined') {
        console.error('❌ Librería QR no cargada');
        alert('Error al cargar la librería. Por favor, recarga la página.');
        return;
    }

    // Inicializar app
    window.app = new QRGeneratorApp();
    console.log('✅ QR Generator Pro iniciado');
});
