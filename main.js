// FarmPro - Main JavaScript File
// Comprehensive farm management platform functionality

// Global variables
let heroSketch;
let weatherChart, cropHealthChart, financialChart;
let chatHistory = [];
let isChatOpen = false;

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    setupNavigation();
    initializeHeroBackground();
    initializeCharts();
    setupScrollAnimations();
    setupChatBot();
    setupWidgetInteractions();
    
    // Add smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
}

// Navigation functionality
function setupNavigation() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (mobileMenu && !mobileMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
            mobileMenu.classList.add('hidden');
        }
    });
}

// Hero background with p5.js organic patterns
function initializeHeroBackground() {
    const heroBg = document.getElementById('hero-bg');
    if (!heroBg) return;
    
    heroSketch = new p5(function(p) {
        let particles = [];
        let time = 0;
        
        p.setup = function() {
            const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('hero-bg');
            
            // Create organic particles
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    size: p.random(20, 80),
                    speed: p.random(0.5, 2),
                    angle: p.random(p.TWO_PI),
                    color: p.random(['#1B4332', '#52796F', '#D4A574'])
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            time += 0.01;
            
            // Draw flowing organic shapes
            particles.forEach((particle, index) => {
                p.push();
                p.translate(particle.x, particle.y);
                p.rotate(particle.angle + time * 0.1);
                
                p.noFill();
                p.stroke(particle.color);
                p.strokeWeight(2);
                p.strokeOpacity(0.3);
                
                // Create organic blob shape
                p.beginShape();
                for (let i = 0; i < 8; i++) {
                    const angle = (i / 8) * p.TWO_PI;
                    const radius = particle.size + p.sin(time + index) * 10;
                    const x = p.cos(angle) * radius;
                    const y = p.sin(angle) * radius;
                    p.vertex(x, y);
                }
                p.endShape(p.CLOSE);
                p.pop();
                
                // Move particle
                particle.x += p.cos(particle.angle) * particle.speed;
                particle.y += p.sin(particle.angle) * particle.speed;
                
                // Wrap around screen
                if (particle.x > p.width + 50) particle.x = -50;
                if (particle.x < -50) particle.x = p.width + 50;
                if (particle.y > p.height + 50) particle.y = -50;
                if (particle.y < -50) particle.y = p.height + 50;
            });
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// Initialize ECharts for data visualization
function initializeCharts() {
    // Weather Chart
    const weatherChartDom = document.getElementById('weather-chart');
    if (weatherChartDom) {
        weatherChart = echarts.init(weatherChartDom);
        const weatherOption = {
            grid: { top: 20, right: 20, bottom: 20, left: 30 },
            xAxis: {
                type: 'category',
                data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                axisLine: { show: false },
                axisTick: { show: false }
            },
            yAxis: {
                type: 'value',
                axisLine: { show: false },
                axisTick: { show: false },
                splitLine: { show: false }
            },
            series: [{
                data: [68, 72, 75, 73, 70, 69, 74],
                type: 'line',
                smooth: true,
                lineStyle: { color: '#D4A574', width: 3 },
                itemStyle: { color: '#D4A574' },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(212, 165, 116, 0.3)' },
                            { offset: 1, color: 'rgba(212, 165, 116, 0.1)' }
                        ]
                    }
                }
            }]
        };
        weatherChart.setOption(weatherOption);
    }
    
    // Crop Health Chart
    const cropHealthChartDom = document.getElementById('crop-health-chart');
    if (cropHealthChartDom) {
        cropHealthChart = echarts.init(cropHealthChartDom);
        const cropHealthOption = {
            grid: { top: 10, right: 10, bottom: 10, left: 10 },
            series: [{
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '50%'],
                data: [
                    { value: 85, name: 'Healthy', itemStyle: { color: '#10B981' } },
                    { value: 10, name: 'Needs Attention', itemStyle: { color: '#F59E0B' } },
                    { value: 5, name: 'Critical', itemStyle: { color: '#EF4444' } }
                ],
                label: { show: false },
                emphasis: { scale: false }
            }]
        };
        cropHealthChart.setOption(cropHealthOption);
    }
    
    // Financial Chart
    const financialChartDom = document.getElementById('financial-chart');
    if (financialChartDom) {
        financialChart = echarts.init(financialChartDom);
        const financialOption = {
            grid: { top: 10, right: 10, bottom: 20, left: 30 },
            xAxis: {
                type: 'category',
                data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                axisLine: { show: false },
                axisTick: { show: false }
            },
            yAxis: {
                type: 'value',
                axisLine: { show: false },
                axisTick: { show: false },
                splitLine: { show: false }
            },
            series: [{
                data: [38000, 42000, 45000, 43000, 48000, 43040],
                type: 'bar',
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: '#1B4332' },
                            { offset: 1, color: '#52796F' }
                        ]
                    }
                },
                barWidth: '60%'
            }]
        };
        financialChart.setOption(financialOption);
    }
}

// Setup scroll-triggered animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all elements with fade-in animation
    document.querySelectorAll('.animate-fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Chatbot functionality
function setupChatBot() {
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function toggleChat() {
    const chatWidget = document.getElementById('chat-widget');
    const chatPanel = document.getElementById('chat-panel');
    
    if (!isChatOpen) {
        chatWidget.classList.add('expanded');
        chatPanel.classList.remove('hidden');
        isChatOpen = true;
        
        // Focus on input
        setTimeout(() => {
            document.getElementById('chat-input').focus();
        }, 300);
    } else {
        chatWidget.classList.remove('expanded');
        chatPanel.classList.add('hidden');
        isChatOpen = false;
    }
}

function openChat() {
    if (!isChatOpen) {
        toggleChat();
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    
    if (!chatInput || !chatMessages) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const response = generateAIResponse(message);
        addChatMessage(response, 'ai');
    }, 1000);
}

function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `flex ${sender === 'user' ? 'justify-end' : 'justify-start'}`;
    
    const messageClass = sender === 'user' 
        ? 'bg-golden text-charcoal' 
        : 'bg-sage bg-opacity-10 text-charcoal';
    
    messageDiv.innerHTML = `
        <div class="max-w-xs px-4 py-2 rounded-lg ${messageClass}">
            ${message}
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Store in chat history
    chatHistory.push({ message, sender, timestamp: new Date() });
}

function generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Crop-related queries
    if (lowerMessage.includes('crop') || lowerMessage.includes('plant')) {
        return "Based on current weather conditions and soil analysis, I recommend planting corn in Field A and soybeans in Field B. The optimal planting window is within the next 7-10 days. Would you like me to create a detailed planting schedule?";
    }
    
    // Weather-related queries
    if (lowerMessage.includes('weather') || lowerMessage.includes('rain')) {
        return "The forecast shows partly cloudy conditions for the next 3 days with temperatures ranging from 68-75°F. Light rainfall is expected on Thursday, which should provide adequate moisture for your crops. I recommend scheduling irrigation for Field B soybeans tomorrow.";
    }
    
    // Livestock-related queries
    if (lowerMessage.includes('livestock') || lowerMessage.includes('cattle') || lowerMessage.includes('animal')) {
        return "Your livestock health monitoring shows 2 cattle requiring attention in the north pasture. I recommend scheduling veterinary checks for animals #247 and #251. All vaccination schedules are current, and the sheep herd is showing excellent health indicators.";
    }
    
    // Market-related queries
    if (lowerMessage.includes('price') || lowerMessage.includes('market')) {
        return "Current market prices: Corn at $5.42/bushel (+2.3%), Soybeans at $12.85/bushel (-1.2%). Based on your crop inventory and market trends, I suggest holding your corn harvest for 2-3 weeks to capitalize on expected price increases.";
    }
    
    // Pest/disease queries
    if (lowerMessage.includes('pest') || lowerMessage.includes('disease') || lowerMessage.includes('bug')) {
        return "I've analyzed your pest monitoring data and found low levels of corn borer activity in Field A. I recommend deploying additional pheromone traps and considering a targeted treatment if levels exceed threshold. Would you like me to schedule a field inspection?";
    }
    
    // Default response
    return "I'm here to help with all your farming needs! I can assist with crop planning, livestock management, weather insights, market analysis, and more. What specific aspect of your farm operation would you like to discuss?";
}

// Widget interaction functions
function setupWidgetInteractions() {
    // Add click handlers to dashboard cards
    document.querySelectorAll('.card-hover').forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

function expandWidget(widgetType) {
    // Create expanded view modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.onclick = function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    };
    
    const content = document.createElement('div');
    content.className = 'bg-white rounded-2xl max-w-4xl w-full max-h-90vh overflow-y-auto p-6';
    
    let widgetContent = '';
    
    switch(widgetType) {
        case 'weather':
            widgetContent = `
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-3xl font-bold text-forest">Weather Dashboard</h2>
                    <button onclick="this.closest('.fixed').remove()" class="text-charcoal hover:text-golden">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div class="grid md:grid-cols-2 gap-6">
                    <div class="bg-sage bg-opacity-10 rounded-xl p-6">
                        <h3 class="text-xl font-semibold text-forest mb-4">Current Conditions</h3>
                        <div class="text-center">
                            <div class="text-6xl mb-4">🌤️</div>
                            <div class="text-4xl font-bold text-charcoal mb-2">72°F</div>
                            <div class="text-lg text-sage">Partly Cloudy</div>
                            <div class="text-sm text-charcoal mt-4">Humidity: 65% | Wind: 8 mph SW</div>
                        </div>
                    </div>
                    <div class="bg-earth bg-opacity-10 rounded-xl p-6">
                        <h3 class="text-xl font-semibold text-forest mb-4">7-Day Forecast</h3>
                        <div class="space-y-3">
                            <div class="flex items-center justify-between">
                                <span class="text-charcoal">Today</span>
                                <div class="flex items-center">
                                    <span class="mr-2">🌤️</span>
                                    <span class="text-charcoal">72°F</span>
                                </div>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-charcoal">Tomorrow</span>
                                <div class="flex items-center">
                                    <span class="mr-2">☀️</span>
                                    <span class="text-charcoal">75°F</span>
                                </div>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-charcoal">Thursday</span>
                                <div class="flex items-center">
                                    <span class="mr-2">🌧️</span>
                                    <span class="text-charcoal">68°F</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="mt-6 bg-golden bg-opacity-10 rounded-xl p-6">
                    <h3 class="text-xl font-semibold text-forest mb-4">Farming Recommendations</h3>
                    <ul class="space-y-2 text-charcoal">
                        <li>• Ideal conditions for planting corn in Field A</li>
                        <li>• Schedule irrigation for soybeans before Thursday's rain</li>
                        <li>• Monitor pest activity during humid conditions</li>
                        <li>• Harvest-ready crops should be collected before Thursday</li>
                    </ul>
                </div>
            `;
            break;
            
        case 'crops':
            widgetContent = `
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-3xl font-bold text-forest">Crop Health Dashboard</h2>
                    <button onclick="this.closest('.fixed').remove()" class="text-charcoal hover:text-golden">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div class="grid md:grid-cols-2 gap-6">
                    <div class="bg-sage bg-opacity-10 rounded-xl p-6">
                        <h3 class="text-xl font-semibold text-forest mb-4">Field Status</h3>
                        <div class="space-y-4">
                            <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                                <div>
                                    <div class="font-semibold text-charcoal">Field A - Corn</div>
                                    <div class="text-sm text-sage">Growth Stage: V6</div>
                                </div>
                                <span class="status-indicator status-healthy"></span>
                            </div>
                            <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                                <div>
                                    <div class="font-semibold text-charcoal">Field B - Soybeans</div>
                                    <div class="text-sm text-sage">Growth Stage: R2</div>
                                </div>
                                <span class="status-indicator status-warning"></span>
                            </div>
                            <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                                <div>
                                    <div class="font-semibold text-charcoal">Field C - Wheat</div>
                                    <div class="text-sm text-sage">Growth Stage: Heading</div>
                                </div>
                                <span class="status-indicator status-healthy"></span>
                            </div>
                        </div>
                    </div>
                    <div class="bg-earth bg-opacity-10 rounded-xl p-6">
                        <h3 class="text-xl font-semibold text-forest mb-4">Recent Alerts</h3>
                        <div class="space-y-3">
                            <div class="p-3 bg-white rounded-lg border-l-4 border-warning">
                                <div class="font-semibold text-charcoal">Low Moisture Detected</div>
                                <div class="text-sm text-sage">Field B requires irrigation within 24 hours</div>
                            </div>
                            <div class="p-3 bg-white rounded-lg border-l-4 border-success">
                                <div class="font-semibold text-charcoal">Growth Milestone</div>
                                <div class="text-sm text-sage">Corn in Field A reached V6 stage</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'livestock':
            widgetContent = `
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-3xl font-bold text-forest">Livestock Management</h2>
                    <button onclick="this.closest('.fixed').remove()" class="text-charcoal hover:text-golden">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div class="grid md:grid-cols-3 gap-6">
                    <div class="bg-sage bg-opacity-10 rounded-xl p-6">
                        <h3 class="text-xl font-semibold text-forest mb-4">Cattle Herd</h3>
                        <div class="text-center mb-4">
                            <div class="text-4xl mb-2">🐄</div>
                            <div class="text-3xl font-bold text-charcoal">156</div>
                            <div class="text-sage">Total Head</div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="flex justify-between">
                                <span class="text-charcoal">Healthy:</span>
                                <span class="text-success font-semibold">148</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-charcoal">Under Treatment:</span>
                                <span class="text-warning font-semibold">6</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-charcoal">Quarantine:</span>
                                <span class="text-danger font-semibold">2</span>
                            </div>
                        </div>
                    </div>
                    <div class="bg-earth bg-opacity-10 rounded-xl p-6">
                        <h3 class="text-xl font-semibold text-forest mb-4">Sheep Flock</h3>
                        <div class="text-center mb-4">
                            <div class="text-4xl mb-2">🐑</div>
                            <div class="text-3xl font-bold text-charcoal">186</div>
                            <div class="text-sage">Total Head</div>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="flex justify-between">
                                <span class="text-charcoal">Healthy:</span>
                                <span class="text-success font-semibold">182</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-charcoal">Lambing Season:</span>
                                <span class="text-info font-semibold">4</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-charcoal">Shearing Due:</span>
                                <span class="text-warning font-semibold">12</span>
                            </div>
                        </div>
                    </div>
                    <div class="bg-golden bg-opacity-10 rounded-xl p-6">
                        <h3 class="text-xl font-semibold text-forest mb-4">Health Alerts</h3>
                        <div class="space-y-3">
                            <div class="p-3 bg-white rounded-lg">
                                <div class="font-semibold text-charcoal text-sm">Cattle #247</div>
                                <div class="text-xs text-sage">Respiratory symptoms - Vet check needed</div>
                            </div>
                            <div class="p-3 bg-white rounded-lg">
                                <div class="font-semibold text-charcoal text-sm">Cattle #251</div>
                                <div class="text-xs text-sage">Lameness evaluation required</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        default:
            widgetContent = `
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-3xl font-bold text-forest">Expanded View</h2>
                    <button onclick="this.closest('.fixed').remove()" class="text-charcoal hover:text-golden">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <p class="text-charcoal">Detailed information coming soon...</p>
            `;
    }
    
    content.innerHTML = widgetContent;
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // Animate modal appearance
    anime({
        targets: modal,
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    anime({
        targets: content,
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 400,
        delay: 100,
        easing: 'easeOutBack'
    });
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Resize charts when window resizes
window.addEventListener('resize', function() {
    if (weatherChart) weatherChart.resize();
    if (cropHealthChart) cropHealthChart.resize();
    if (financialChart) financialChart.resize();
});

// Cleanup function
window.addEventListener('beforeunload', function() {
    if (heroSketch) {
        heroSketch.remove();
    }
    if (weatherChart) weatherChart.dispose();
    if (cropHealthChart) cropHealthChart.dispose();
    if (financialChart) financialChart.dispose();
});

// Export functions for global access
window.scrollToSection = scrollToSection;
window.toggleChat = toggleChat;
window.openChat = openChat;
window.sendMessage = sendMessage;
window.expandWidget = expandWidget;