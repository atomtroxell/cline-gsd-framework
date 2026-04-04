#!/usr/bin/env node

/**
 * GSD Optimization Module
 * 
 * Advanced efficiency optimizations for GSD workflows using Cline features.
 * Implements caching, predictive loading, redundancy avoidance, and intelligent context management.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

class GSDOptimization {
  constructor() {
    this.cacheDir = path.join(__dirname, '..', '.gsd-cache');
    this.ensureCacheDir();
    
    // In-memory caches with TTL (Time To Live)
    this.fileCache = new Map();        // File content cache
    this.dirCache = new Map();         // Directory listing cache  
    this.patternCache = new Map();     // Pattern matching cache
    this.opResultCache = new Map();    // Operation result cache
    
    // TTL settings (in milliseconds)
    this.ttl = {
      file: 300000,    // 5 minutes for files
      dir: 60000,      // 1 minute for directories
      pattern: 900000, // 15 minutes for patterns
      operation: 1800000 // 30 minutes for operations
    };
    
    // Statistics tracking
    this.stats = {
      cacheHits: 0,
      cacheMisses: 0,
      fileReads: 0,
      dirListings: 0,
      redundantOps: 0,
      savedReads: 0
    };
    
    // Predictive loading patterns
    this.prefetchPatterns = {
      'plan-phase': ['gsd-manifest.json', 'package.json', 'README.md', '.gitignore'],
      'execute-phase': ['src/', 'lib/', 'scripts/', 'package.json'],
      'verify-work': ['test/', 'spec/', 'cypress/', 'jest.config.js'],
      'ship-phase': ['dist/', 'build/', 'deploy/', 'Dockerfile']
    };
    
    this.loadCacheFromDisk();
  }
  
  ensureCacheDir() {
    if (!fs.existsSync(this.cacheDir)) {
      fs.mkdirSync(this.cacheDir, { recursive: true });
    }
  }
  
  loadCacheFromDisk() {
    try {
      const cacheFile = path.join(this.cacheDir, 'optimization-cache.json');
      if (fs.existsSync(cacheFile)) {
        const data = fs.readFileSync(cacheFile, 'utf8');
        const cacheData = JSON.parse(data);
        
        // Load file cache with timestamps
        if (cacheData.fileCache) {
          Object.entries(cacheData.fileCache).forEach(([key, entry]) => {
            this.fileCache.set(key, entry);
          });
        }
        
        // Load pattern cache
        if (cacheData.patternCache) {
          Object.entries(cacheData.patternCache).forEach(([key, entry]) => {
            this.patternCache.set(key, entry);
          });
        }
        
        console.log(`✅ Loaded ${this.fileCache.size} file entries from cache`);
      }
    } catch (error) {
      console.warn(`⚠️ Could not load cache from disk: ${error.message}`);
    }
  }
  
  saveCacheToDisk() {
    try {
      const cacheFile = path.join(this.cacheDir, 'optimization-cache.json');
      const cacheData = {
        fileCache: Object.fromEntries(this.fileCache),
        patternCache: Object.fromEntries(this.patternCache),
        stats: this.stats,
        timestamp: Date.now()
      };
      
      fs.writeFileSync(cacheFile, JSON.stringify(cacheData, null, 2), 'utf8');
    } catch (error) {
      console.warn(`⚠️ Could not save cache to disk: ${error.message}`);
    }
  }
  
  /**
   * Smart file reader with caching
   */
  async readFile(filePath, options = {}) {
    const absolutePath = path.resolve(filePath);
    const cacheKey = `file:${absolutePath}`;
    
    // Check cache first
    const cached = this.fileCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < this.ttl.file) {
      this.stats.cacheHits++;
      this.stats.savedReads++;
      return cached.content;
    }
    
    // Cache miss - read file
    this.stats.cacheMisses++;
    this.stats.fileReads++;
    
    try {
      const content = fs.readFileSync(absolutePath, 'utf8');
      
      // Store in cache
      this.fileCache.set(cacheKey, {
        content,
        timestamp: Date.now(),
        size: content.length,
        hash: this.hashContent(content)
      });
      
      return content;
    } catch (error) {
      throw error;
    }
  }
  
  /**
   * Smart directory lister with caching
   */
  async listFiles(dirPath, recursive = false) {
    const absolutePath = path.resolve(dirPath);
    const cacheKey = `dir:${absolutePath}:${recursive}`;
    
    // Check cache first
    const cached = this.dirCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < this.ttl.dir) {
      this.stats.cacheHits++;
      return cached.files;
    }
    
    // Cache miss - list files
    this.stats.cacheMisses++;
    this.stats.dirListings++;
    
    const files = this._listFilesSync(absolutePath, recursive);
    
    // Store in cache
    this.dirCache.set(cacheKey, {
      files,
      timestamp: Date.now(),
      count: files.length
    });
    
    return files;
  }
  
  _listFilesSync(dirPath, recursive, allFiles = []) {
    try {
      const items = fs.readdirSync(dirPath, { withFileTypes: true });
      
      for (const item of items) {
        const fullPath = path.join(dirPath, item.name);
        
        if (item.isDirectory()) {
          if (recursive) {
            this._listFilesSync(fullPath, recursive, allFiles);
          } else {
            allFiles.push(fullPath + '/');
          }
        } else {
          allFiles.push(fullPath);
        }
      }
      
      return allFiles;
    } catch (error) {
      console.warn(`⚠️ Could not list directory ${dirPath}: ${error.message}`);
      return [];
    }
  }
  
  /**
   * Batch multiple operations for efficiency
   */
  async batchOperations(operations) {
    const results = [];
    
    // Group operations by type for potential parallel execution
    const groupedOps = {
      readFiles: [],
      listDirs: [],
      searchFiles: []
    };
    
    for (const op of operations) {
      switch (op.type) {
        case 'read_file':
          groupedOps.readFiles.push(op);
          break;
        case 'list_files':
          groupedOps.listDirs.push(op);
          break;
        case 'search_files':
          groupedOps.searchFiles.push(op);
          break;
      }
    }
    
    // Execute file reads (could be parallelized in future)
    for (const op of groupedOps.readFiles) {
      try {
        const content = await this.readFile(op.path);
        results.push({ type: op.type, path: op.path, result: content });
      } catch (error) {
        results.push({ type: op.type, path: op.path, error: error.message });
      }
    }
    
    // Execute directory listings
    for (const op of groupedOps.listDirs) {
      try {
        const files = await this.listFiles(op.path, op.recursive || false);
        results.push({ type: op.type, path: op.path, result: files });
      } catch (error) {
        results.push({ type: op.type, path: op.path, error: error.message });
      }
    }
    
    return results;
  }
  
  /**
   * Predictive prefetching based on workflow phase
   */
  async prefetchForPhase(phase, basePath = '.') {
    const patterns = this.prefetchPatterns[phase] || [];
    const prefetchOps = [];
    
    for (const pattern of patterns) {
      if (pattern.endsWith('/')) {
        // Directory pattern
        prefetchOps.push({
          type: 'list_files',
          path: path.join(basePath, pattern),
          recursive: false
        });
      } else if (pattern.endsWith('.json') || pattern.endsWith('.md') || pattern.endsWith('.js')) {
        // File pattern
        prefetchOps.push({
          type: 'read_file',
          path: path.join(basePath, pattern)
        });
      }
    }
    
    // Execute prefetch operations
    const results = await this.batchOperations(prefetchOps);
    return results;
  }
  
  /**
   * Pattern matching with caching
   */
  async matchPattern(content, patternType, options = {}) {
    const cacheKey = `pattern:${patternType}:${this.hashContent(content)}`;
    
    // Check cache first
    const cached = this.patternCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < this.ttl.pattern) {
      this.stats.cacheHits++;
      return cached.result;
    }
    
    // Cache miss - perform pattern matching
    this.stats.cacheMisses++;
    
    let result;
    switch (patternType) {
      case 'gsd-project':
        result = this._detectGSDProject(content);
        break;
      case 'kanban-integration':
        result = this._detectKanbanIntegration(content);
        break;
      case 'multi-agent':
        result = this._detectMultiAgent(content);
        break;
      default:
        result = null;
    }
    
    // Store in cache
    if (result !== null) {
      this.patternCache.set(cacheKey, {
        result,
        timestamp: Date.now()
      });
    }
    
    return result;
  }
  
  _detectGSDProject(content) {
    const gsdIndicators = [
      'GSD Methodology',
      'gsd-manifest',
      '/gsd-',
      'pattern-based',
      'metadata-first'
    ];
    
    return gsdIndicators.filter(indicator => 
      content.includes(indicator)
    ).length > 2;
  }
  
  _detectKanbanIntegration(content) {
    const kanbanIndicators = [
      'Kanban',
      'kanban',
      'board',
      'column',
      'workflow',
      'visual tracking'
    ];
    
    return kanbanIndicators.filter(indicator => 
      content.includes(indicator)
    ).length > 3;
  }
  
  _detectMultiAgent(content) {
    const agentIndicators = [
      'multi-agent',
      'parallel execution',
      'agent spawning',
      'coordination',
      'synchronization'
    ];
    
    return agentIndicators.filter(indicator => 
      content.includes(indicator)
    ).length > 2;
  }
  
  /**
   * Intelligent context compression
   */
  compressContext(context, options = {}) {
    const maxSize = options.maxSize || 10000; // Default 10KB
    
    if (JSON.stringify(context).length <= maxSize) {
      return context; // No compression needed
    }
    
    // Simple compression: keep only essential fields
    const compressed = {
      essential: {},
      summary: {}
    };
    
    // Identify and preserve essential fields
    const essentialFields = [
      'projectName', 'currentPhase', 'objectives', 
      'decisions', 'nextActions', 'checkpoints'
    ];
    
    for (const field of essentialFields) {
      if (context[field]) {
        compressed.essential[field] = context[field];
      }
    }
    
    // Create summaries for large fields
    if (context.history && Array.isArray(context.history)) {
      compressed.summary.history = {
        count: context.history.length,
        recent: context.history.slice(-5)
      };
    }
    
    if (context.files && Array.isArray(context.files)) {
      compressed.summary.files = {
        count: context.files.length,
        types: this._analyzeFileTypes(context.files)
      };
    }
    
    return compressed;
  }
  
  _analyzeFileTypes(files) {
    const types = {};
    
    for (const file of files) {
      const ext = path.extname(file).toLowerCase() || 'none';
      types[ext] = (types[ext] || 0) + 1;
    }
    
    return types;
  }
  
  /**
   * File read tracking to avoid duplicates
   */
  trackFileRead(filePath) {
    const absolutePath = path.resolve(filePath);
    const stats = fs.statSync(absolutePath);
    
    const trackingData = {
      path: absolutePath,
      size: stats.size,
      mtime: stats.mtimeMs,
      readCount: 1,
      lastRead: Date.now()
    };
    
    // Check if we've already read this file recently
    const existing = this.fileCache.get(`track:${absolutePath}`);
    if (existing && Date.now() - existing.lastRead < 60000) { // Within 1 minute
      existing.readCount++;
      existing.lastRead = Date.now();
      this.stats.redundantOps++;
    }
    
    return trackingData;
  }
  
  /**
   * Get optimization statistics
   */
  getStats() {
    const totalOps = this.stats.cacheHits + this.stats.cacheMisses;
    const cacheHitRate = totalOps > 0 ? 
      (this.stats.cacheHits / totalOps * 100).toFixed(1) : 0;
    
    return {
      ...this.stats,
      cacheHitRate: `${cacheHitRate}%`,
      fileCacheSize: this.fileCache.size,
      dirCacheSize: this.dirCache.size,
      patternCacheSize: this.patternCache.size,
      estimatedTimeSaved: this.stats.savedReads * 50, // Assume 50ms per file read
      memoryUsage: process.memoryUsage()
    };
  }
  
  /**
   * Clear caches (for testing or memory management)
   */
  clearCache(cacheType = 'all') {
    switch (cacheType) {
      case 'file':
        this.fileCache.clear();
        break;
      case 'dir':
        this.dirCache.clear();
        break;
      case 'pattern':
        this.patternCache.clear();
        break;
      case 'all':
        this.fileCache.clear();
        this.dirCache.clear();
        this.patternCache.clear();
        this.opResultCache.clear();
        break;
    }
    
    this.saveCacheToDisk();
  }
  
  /**
   * Utility function for content hashing
   */
  hashContent(content) {
    return crypto.createHash('md5').update(content).digest('hex');
  }
  
  /**
   * Generate optimization report
   */
  generateReport() {
    const stats = this.getStats();
    
    return `
📊 GSD Optimization Report
==========================

Cache Performance:
  • Cache Hit Rate: ${stats.cacheHitRate}
  • File Cache Entries: ${stats.fileCacheSize}
  • Directory Cache Entries: ${stats.dirCacheSize}
  • Pattern Cache Entries: ${stats.patternCacheSize}

Operations:
  • Total File Reads: ${stats.fileReads}
  • Saved File Reads: ${stats.savedReads}
  • Directory Listings: ${stats.dirListings}
  • Redundant Operations Avoided: ${stats.redundantOps}

Performance Impact:
  • Estimated Time Saved: ${stats.estimatedTimeSaved}ms
  • Cache Hits: ${stats.cacheHits}
  • Cache Misses: ${stats.cacheMisses}

Memory Usage:
  • RSS: ${Math.round(stats.memoryUsage.rss / 1024 / 1024)}MB
  • Heap Total: ${Math.round(stats.memoryUsage.heapTotal / 1024 / 1024)}MB
  • Heap Used: ${Math.round(stats.memoryUsage.heapUsed / 1024 / 1024)}MB

Recommendations:
  ${this._generateRecommendations(stats)}
    `;
  }
  
  _generateRecommendations(stats) {
    const recommendations = [];
    
    if (stats.cacheHitRate < 30) {
      recommendations.push('• Increase cache TTL for frequently accessed files');
    }
    
    if (stats.redundantOps > 10) {
      recommendations.push('• Implement stronger duplicate operation detection');
    }
    
    if (stats.fileCacheSize > 100) {
      recommendations.push('• Consider periodic cache pruning for older entries');
    }
    
    if (stats.savedReads < 5) {
      recommendations.push('• Expand prefetch patterns for current workflow');
    }
    
    return recommendations.length > 0 ? recommendations.join('\n  ') : '• Optimization profile looks good!';
  }
}

// Export for use in other modules
module.exports = GSDOptimization;

// Command-line interface
if (require.main === module) {
  const optimizer = new GSDOptimization();
  
  const command = process.argv[2];
  
  switch (command) {
    case 'stats':
      console.log(optimizer.generateReport());
      break;
      
    case 'prefetch':
      const phase = process.argv[3] || 'plan-phase';
      const basePath = process.argv[4] || '.';
      
      console.log(`🔍 Prefetching for phase: ${phase}`);
      optimizer.prefetchForPhase(phase, basePath)
        .then(results => {
          console.log(`✅ Prefetched ${results.length} resources`);
          results.forEach(result => {
            if (result.error) {
              console.log(`  ⚠️ ${result.path}: ${result.error}`);
            } else {
              const size = result.type === 'read_file' ? 
                result.result.length : 
                result.result.length;
              console.log(`  ✓ ${result.path} (${size} bytes/items)`);
            }
          });
        })
        .catch(error => {
          console.error(`❌ Prefetch failed: ${error.message}`);
        });
      break;
      
    case 'clear':
      const cacheType = process.argv[3] || 'all';
      optimizer.clearCache(cacheType);
      console.log(`✅ Cleared ${cacheType} cache`);
      break;
      
    case 'test':
      // Run a simple test
      console.log('🧪 Running optimization test...');
      
      const testOps = [
        { type: 'read_file', path: 'package.json' },
        { type: 'list_files', path: '.', recursive: false },
        { type: 'read_file', path: 'README.md' }
      ];
      
      optimizer.batchOperations(testOps)
        .then(results => {
          console.log(`✅ Test completed: ${results.length} operations`);
          console.log(optimizer.generateReport());
        });
      break;
      
    default:
      console.log(`
GSD Optimization CLI
====================

Usage:
  node gsd-optimization.js [command] [options]

Commands:
  stats                    Show optimization statistics
  prefetch [phase] [path]  Prefetch resources for a workflow phase
  clear [type]            Clear cache (all, file, dir, pattern)
  test                    Run optimization test

Examples:
  node gsd-optimization.js stats
  node gsd-optimization.js prefetch plan-phase
  node gsd-optimization.js clear file
      `);
      break;
  }
  
  // Save cache on exit
  process.on('exit', () => {
    optimizer.saveCacheToDisk();
  });
}