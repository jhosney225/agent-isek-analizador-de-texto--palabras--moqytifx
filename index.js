```javascript
const fs = require('fs');
const readline = require('readline');

// Clase para analizar texto
class TextAnalyzer {
  constructor(text) {
    this.text = text;
    this.words = [];
    this.sentences = [];
    this.paragraphs = [];
    this.analyze();
  }

  analyze() {
    // Dividir en párrafos
    this.paragraphs = this.text.split(/\n\n+/).filter(p => p.trim());

    // Dividir en oraciones
    this.sentences = this.text
      .split(/[.!?]+/)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    // Dividir en palabras
    this.words = this.text
      .toLowerCase()
      .replace(/[^a-záéíóúñ\s]/g, '')
      .split(/\s+/)
      .filter(w => w.length > 0);
  }

  getWordCount() {
    return this.words.length;
  }

  getSentenceCount() {
    return this.sentences.length;
  }

  getParagraphCount() {
    return this.paragraphs.length;
  }

  getCharacterCount(includeSpaces = true) {
    if (includeSpaces) {
      return this.text.length;
    }
    return this.text.replace(/\s/g, '').length;
  }

  getAverageWordLength() {
    if (this.words.length === 0) return 0;
    const totalLength = this.words.reduce((sum, word) => sum + word.length, 0);
    return (totalLength / this.words.length).toFixed(2);
  }

  getAverageWordsPerSentence() {
    if (this.sentences.length === 0) return 0;
    return (this.words.length / this.sentences.length).toFixed(2);
  }

  getAverageWordsPerParagraph() {
    if (this.paragraphs.length === 0) return 0;
    return (this.words.length / this.paragraphs.length).toFixed(2);
  }

  getUniqueWords() {
    const unique = new Set(this.words);
    return unique.size;
  }

  getWordFrequency(topN = 10) {
    const frequency = {};
    
    this.words.forEach(word => {
      frequency[word] = (frequency[word] || 0) + 1;
    });

    return Object.entries(frequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, topN)
      .map(([word, count]) => ({ word, count }));
  }

  getLongestWord() {
    if (this.words.length === 0) return null;
    return this.words.reduce((longest, current) => 
      current.length > longest.length ? current : longest
    );
  }

  getShortestWord() {
    if (this.words.length === 0) return null;
    return this.words.reduce((shortest, current) => 
      current.length < shortest.length ? current : shortest
    );
  }

  getSentenceLength() {
    return this.sentences.map(sentence => ({
      sentence: sentence.substring(0, 50) + (sentence.length > 50 ? '...' : ''),
      wordCount: sentence.split(/\s+/).filter(w => w.length > 0).length
    })).slice(0, 5);
  }

  getReadabilityScore() {
    const characters = this.getCharacterCount(false);
    const words = this.getWordCount();
    const sentences = this.getSentenceCount();

    if (words === 0 || sentences === 0) return 0;

    // Flesch-Kincaid Grade Level
    const score = 0.39 * (words / sentences) + 11.8 * (characters / words) - 15.59;
    return Math.max(0, score.toFixed(2));
  }

  printFullReport() {
    console.log('\n' + '='.repeat(70));
    console.log('ANÁLISIS COMPLETO DE TEXTO');
    console.log('='.repeat(70));

    console.log('\n📊 ESTADÍSTICAS GENERALES:');
    console.log(`  • Palabras totales: ${this.getWordCount()}`);
    console.log(`  • Oraciones: ${this.getSentenceCount()}`);
    console.log(`  • Párrafos: ${this.getParagraphCount()}`);
    console.log(`  • Caracteres (con espacios): ${this.getCharacterCount(true)}`);
    console.log(`  • Caracteres (sin espacios): ${this.getCharacterCount(false)}`);

    console.log('\n📈 PROMEDIOS:');
    console.log(`  • Longitud promedio de palabras: ${this.getAverageWordLength()} caracteres`);
    console.log(`  • Palabras por oración: ${this.getAverageWordsPerSentence()}`);
    console.log(`  • Palabras por párrafo: ${this.getAverageWordsPerParagraph()}`);

    console.log('\n🔤 ANÁLISIS DE PALABRAS:');
    console.log(`  • Palabras únicas: ${this.getUniqueWords()}`);
    console.log(`  • Palabra más larga: "${this.getLongestWord()}" (${this.getLongestWord().length} caracteres)`);
    console.log(`  • Palabra más corta: "${this.getShortestWord()}" (${this.getShortestWord().length} caracteres)`);

    console.log('\n🔝 TOP 10 PALABRAS MÁS FRECUENTES:');
    const frequency = this.