// Main Application Entry Point - Refactored Architecture
// Bootstraps the entire application with new modular architecture

import { eventBus } from './core/event-bus.js';
import { stateManager } from './core/state-manager.js';
import { moduleLoader } from './core/module-loader.js';
import { di } from './core/dependency-injector.js';
import { featureFlags } from './config/feature-flags.js';
import { audioDefaults } from './config/defaults.js';

// Services
import { chordSequenceService } from './services/chord-sequence-service.js';
import { audioService } from './services/audio-service.js';
import { analysisService } from './services/analysis-service.js';

class HarmonicAnalyzerApp {
    constructor() {
        this.initialized = false;
        this.version = '2.0.0-refactored';
        this.startTime = Date.now();
    }

    // Initialize the application
    async initialize() {
        console.log('🎵 Harmonic Analyzer - Initializing Refactored Architecture...');
        
        try {
            // Initialize core systems
            await this.initializeCore();
            
            // Register services
            this.registerServices();
            
            // Register modules for dynamic loading
            this.registerModules();
            
            // Initialize state with defaults
            this.initializeState();
            
            // Set up global event handlers
            this.setupGlobalEventHandlers();
            
            // Initialize UI compatibility layer
            await this.initializeUICompatibility();
            
            // Initialize services
            await this.initializeServices();
            
            this.initialized = true;
            
            const initTime = Date.now() - this.startTime;
            console.log(`✅ Harmonic Analyzer initialized in ${initTime}ms`);
            console.log('Architecture:', {
                version: this.version,
                eventBus: 'Active',
                stateManager: 'Active', 
                moduleLoader: 'Ready',
                dependencyInjection: 'Active',
                featureFlags: Object.keys(featureFlags).filter(f => featureFlags[f]).length + ' enabled'
            });
            
            eventBus.emit('applicationInitialized', {
                version: this.version,
                initTime: initTime,
                features: featureFlags
            });
            
            return true;
            
        } catch (error) {
            console.error('❌ Failed to initialize Harmonic Analyzer:', error);
            eventBus.emit('applicationError', { error: error.message });
            return false;
        }
    }

    // Initialize core systems
    async initializeCore() {
        console.log('🔧 Initializing core systems...');
        
        // Set debug mode if in development
        if (window.location.hostname === 'localhost') {
            eventBus.setDebugMode(true);
            stateManager.subscribeToAll((data) => {
                console.log('State changed:', data.path, data.value);
            });
        }
        
        console.log('✓ Core systems initialized');
    }

    // Register services with dependency injection
    registerServices() {
        console.log('📦 Registering services...');
        
        // Register services as singletons
        di.singleton('chordSequenceService', chordSequenceService);
        di.singleton('audioService', audioService);
        di.singleton('analysisService', analysisService);
        di.singleton('eventBus', eventBus);
        di.singleton('stateManager', stateManager);
        
        console.log('✓ Services registered');
    }

    // Register modules for dynamic loading
    registerModules() {
        console.log('🧩 Registering modules...');
        
        // Music theory modules
        moduleLoader.register('noteMapping', {
            path: '/js/theory/notes/note-mappings.js',
            type: 'module',
            exportName: 'NoteMappings'
        });
        
        moduleLoader.register('chordParser', {
            path: '/js/theory/chords/chord-parser.js',
            type: 'module',
            exportName: 'chordParser'
        });
        
        moduleLoader.register('chordBuilder', {
            path: '/js/theory/chords/chord-builder.js',
            type: 'module',
            exportName: 'ChordBuilder'
        });
        
        // Audio modules
        moduleLoader.register('audioContext', {
            path: '/js/audio/engine/audio-context.js',
            type: 'module',
            exportName: 'audioContextManager'
        });
        
        moduleLoader.register('instrumentCatalog', {
            path: '/js/audio/presets/instrument-catalog.js',
            type: 'module',
            exportName: 'instrumentCatalog'
        });

        // Analysis modules  
        moduleLoader.register('keyDetector', {
            path: '/js/analysis/key-detection/key-detector.js',
            type: 'module',
            exportName: 'keyDetector'
        });

        moduleLoader.register('romanNumeralConverter', {
            path: '/js/analysis/roman-numerals/converter.js',
            type: 'module', 
            exportName: 'romanNumeralConverter'
        });

        moduleLoader.register('sequenceGenerator', {
            path: '/js/analysis/generation/sequence-generator.js',
            type: 'module',
            exportName: 'sequenceGenerator'
        });

        // Data modules
        moduleLoader.register('patternIndex', {
            path: '/js/data/patterns/pattern-index.js',
            type: 'module',
            exportName: 'patternIndex'
        });

        // UI components
        moduleLoader.register('analysisDisplay', {
            path: '/js/ui/components/analysis-display.js',
            type: 'module',
            exportName: 'analysisDisplay'
        });

        moduleLoader.register('generationDisplay', {
            path: '/js/ui/components/generation-display.js',
            type: 'module',
            exportName: 'generationDisplay'
        });

        // Integration modules
        moduleLoader.register('legacyBridge', {
            path: '/js/ui/integration/legacy-bridge.js',
            type: 'module',
            exportName: 'legacyBridge'
        });
        
        console.log('✓ Modules registered');
    }

    // Initialize application state
    initializeState() {
        console.log('💾 Initializing application state...');
        
        // Set default state values
        stateManager.setState({
            // Chord sequence
            chordSequence: [],
            currentChordIndex: -1,
            
            // Audio settings
            isPlaying: false,
            isPaused: false,
            currentTempo: audioDefaults.tempo,
            masterVolume: audioDefaults.masterVolume,
            currentInstrument: audioDefaults.currentInstrument,
            
            // UI state
            activeChordBuilder: 'tertian',
            patternBrowserFilter: 'all',
            isAudioModuleExpanded: false,
            
            // Analysis
            currentKey: null,
            detectedPatterns: [],
            autoAnalysis: true,
            showRomanNumerals: true,
            analysisResults: null,
            generatedSequences: [],
            
            // Application meta
            applicationVersion: this.version,
            lastInitialized: new Date().toISOString()
        });
        
        console.log('✓ Application state initialized');
    }

    // Set up global event handlers
    setupGlobalEventHandlers() {
        console.log('🎧 Setting up global event handlers...');
        
        // Handle errors globally
        eventBus.on('error', (error) => {
            console.error('Application error:', error);
        });
        
        // Handle warnings
        eventBus.on('warning', (warning) => {
            console.warn('Application warning:', warning);
        });
        
        // Handle state changes for persistence
        eventBus.on('stateChanged', (data) => {
            // Could save to localStorage here
            if (data.path === 'chordSequence') {
                eventBus.emit('sequenceChanged', { sequence: data.value });
            }
        });
        
        // Handle module loading events
        eventBus.on('moduleLoadError', (data) => {
            console.error(`Failed to load module: ${data.name}`, data.error);
        });
        
        // Handle service events
        eventBus.on('chordAdded', (data) => {
            console.log(`Chord added: ${data.chord}`);
        });
        
        console.log('✓ Global event handlers set up');
    }

    // Initialize UI compatibility layer for existing code
    async initializeUICompatibility() {
        console.log('🎨 Initializing UI compatibility layer...');
        
        // Make services available globally for existing UI code
        window.chordSequenceService = di.resolve('chordSequenceService');
        window.audioService = di.resolve('audioService');
        window.analysisService = di.resolve('analysisService');
        window.harmonicApp = this;
        
        // Provide backward compatibility for existing functions
        this.setupBackwardCompatibility();
        
        console.log('✓ UI compatibility layer initialized');
    }

    // Set up backward compatibility
    setupBackwardCompatibility() {
        // Legacy function compatibility
        window.addQuickChords = () => {
            const input = document.getElementById('quickInput');
            if (input && input.value) {
                chordSequenceService.parseAndAddChords(input.value);
                input.value = '';
            }
        };
        
        window.clearSequence = () => {
            chordSequenceService.clearSequence();
        };
        
        window.clearQuickInput = () => {
            const input = document.getElementById('quickInput');
            if (input) input.value = '';
        };
        
        // Update sequence display when state changes
        stateManager.subscribe('chordSequence', (data) => {
            this.updateSequenceDisplay(data.newValue);
        });
    }

    // Initialize services
    async initializeServices() {
        console.log('🎼 Initializing services...');
        
        try {
            // Initialize audio service
            await audioService.initialize();
            console.log('✓ Audio service initialized');

            // Initialize analysis service
            await analysisService.getStats(); // Ensure it's initialized
            console.log('✓ Analysis service initialized');

            // Load UI integration modules
            try {
                await moduleLoader.load('legacyBridge');
                console.log('✓ Legacy bridge initialized');
            } catch (error) {
                console.warn('Legacy bridge failed to load:', error);
            }

            // Load UI components
            try {
                await moduleLoader.load('analysisDisplay');
                await moduleLoader.load('generationDisplay');
                console.log('✓ UI components initialized');
            } catch (error) {
                console.warn('Some UI components failed to load:', error);
            }
            
            console.log('✓ All services initialized');
            
        } catch (error) {
            console.error('Failed to initialize services:', error);
            throw error;
        }
    }

    // Update sequence display (compatibility with existing UI)
    updateSequenceDisplay(sequence = null) {
        const currentSequence = sequence || stateManager.getState('chordSequence') || [];
        const sequenceContainer = document.getElementById('chordSequence');
        
        if (!sequenceContainer) return;
        
        if (currentSequence.length === 0) {
            sequenceContainer.innerHTML = '<span class="empty-sequence">No chords added yet - use Quick Input or Chord Builder below</span>';
        } else {
            sequenceContainer.innerHTML = currentSequence
                .map((chord, index) => `
                    <span class="chord-item" data-index="${index}">
                        ${chord}
                        <button class="remove-chord" onclick="window.harmonicApp.removeChord(${index})">×</button>
                    </span>
                `).join(' ');
        }
    }

    // Remove chord (backward compatibility)
    removeChord(index) {
        chordSequenceService.removeChord(index);
    }

    // Get application info
    getInfo() {
        return {
            version: this.version,
            initialized: this.initialized,
            state: stateManager.getState(),
            services: {
                chordSequence: !!di.getModule('chordSequenceService'),
                audio: !!di.getModule('audioService'),
                analysis: !!di.getModule('analysisService')
            },
            features: featureFlags,
            performance: {
                initTime: this.initialized ? Date.now() - this.startTime : null
            }
        };
    }

    // Cleanup on unload
    cleanup() {
        console.log('🧹 Cleaning up Harmonic Analyzer...');
        
        audioService.cleanup();
        eventBus.removeAllListeners();
        moduleLoader.cleanup();
        
        console.log('✓ Cleanup completed');
    }
}

// Create and initialize application
const harmonicApp = new HarmonicAnalyzerApp();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => harmonicApp.initialize());
} else {
    harmonicApp.initialize();
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => harmonicApp.cleanup());

// Export for global access
window.harmonicApp = harmonicApp;
export default harmonicApp;