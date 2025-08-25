<template>
  <div class="container">
    <div class="calculator">
      <div class="screen" style="position: relative; z-index: 10;">
        {{ display }}
      </div>
      <div class="button-row">
        <button id="shift-btn" @click="toggleShift"></button>
        <button id="alpha-btn" @click="handleClick('ALPHA')"></button>
        <button id="up-btn" @click="handleClick('↑')">↑</button>
        <button id="menu-btn" @click="handleClick('MENU')"></button>
      </div>
      <div class="button-row">
        <div class="blank"></div>
        <div class="blank"></div>
        <button id="left-btn" @click="handleClick('←')">←</button>
        <div class="blank"></div>
        <button id="right-btn" @click="handleClick('→')">→</button>
      </div>
      <div class="button-row">
        <button id="optn-btn" @click="handleClick('OPTN')">OPTN</button>
        <button id="x3-btn" @click="handleClick('x³')">x³</button>
        <div class="blank"></div>
        <button id="down-btn" @click="handleClick('↓')">↓</button>
        <div class="blank"></div>
        <button id="abs-btn" @click="handleClick('Abs')">Abs</button>
        <button id="log-btn" @click="handleClick('log')">log</button>
      </div>
      <div class="button-row">
        <button id="frac-btn" @click="handleClick('Frac')">Frac</button>
        <button id="sqrt-btn" @click="handleClick('√')">√</button>
        <button id="x2-btn" @click="handleClick('x²')">x²</button>
        <button id="xpow-btn" @click="handleClick('x^')">x^</button>
        <button id="log-btn2" @click="handleClick('log10')">log</button>
        <button id="ln-btn" @click="handleClick('ln')">ln</button>
      </div>
      <div class="button-row">
        <button id="neg-btn" @click="handleClick('(-)')">(-)</button>
        <button id="empty-btn" @click="handleClick('')"></button>
        <button id="xinv-btn" @click="handleClick('x⁻¹')">x⁻¹</button>
        <button id="sin-btn" @click="handleClick(shiftActive ? 'arcsin' : 'sin')">sin</button>
        <button id="cos-btn" @click="handleClick(shiftActive ? 'arccos' : 'cos')">cos</button>
        <button id="tan-btn" @click="handleClick(shiftActive ? 'arctan' : 'tan')">tan</button>
      </div>
      <div class="button-row">
        <button id="sto-btn" @click="handleClick('STO')">STO</button>
        <button id="eng-btn" @click="handleClick('ENG')">ENG</button>
        <button id="paren-open-btn" @click="handleOpenParen">(</button>
        <button id="paren-close-btn" @click="handleClick(shiftActive ? ',' : ')')">,</button>
        <button id="sd-btn" @click="handleClick('S<=>D')">S<=>D</button>
        <button id="mplus-btn" @click="handleClick('M+')">M+</button>
      </div>
      <div class="button-row">
        <button id="seven-btn" @click="handleClick('7')">7</button>
        <button id="eight-btn" @click="handleClick('8')">8</button>
        <button id="nine-btn" @click="handleClick('9')">9</button>
        <button id="del-btn" @click="handleClick('DEL')">DEL</button>
        <button id="ac-btn" @click="handleClick('AC')">AC</button>
      </div>
      <div class="button-row">
        <button id="four-btn" @click="handleClick('4')">4</button>
        <button id="five-btn" @click="handleClick('5')">5</button>
        <button id="six-btn" @click="handleClick('6')">6</button>
        <button id="mult-btn" @click="handleClick('*')">*</button>
        <button id="div-btn" @click="handleClick('/')">/</button>
      </div>
      <div class="button-row">
        <button id="one-btn" @click="handleClick('1')">1</button>
        <button id="two-btn" @click="handleClick('2')">2</button>
        <button id="three-btn" @click="handleClick('3')">3</button>
        <button id="plus-btn" @click="handleClick('+')">+</button>
        <button id="minus-btn" @click="handleClick('-')">-</button>
      </div>
      <div class="button-row">
        <button id="zero-btn" @click="handleClick('0')">0</button>
        <button id="dot-btn" @click="handleClick('.')">.</button>
        <button id="exp-btn" @click="handleClick('*10^x')">*10^x</button>
        <button id="ans-btn" @click="handleClick('Ans')">Ans</button>
        <button id="equals-btn" @click="calculate">=</button>
      </div>
    </div>
  </div>
</template>

<script>
import { handleClick, calculate } from '../logic/calclogic.js';
import axios from 'axios';

export default {
  name: 'Casio',
  data() {
    return {
      display: '0',
      shiftActive: false
    };
  },
  methods: {
    handleClick(value) {
      this.display = handleClick(this.display, value, this.shiftActive);
      if (value !== 'SHIFT') {
        this.shiftActive = false;
      }
    },
    handleOpenParen() {
      this.display = handleClick(this.display, '(', this.shiftActive);
      this.shiftActive = false;
    },
    toggleShift() {
      this.shiftActive = !this.shiftActive;
    },
    async calculate() {
      try {
        const result = calculate(this.display, this.shiftActive);
        console.log('Uttrykk:', this.display, 'Resultat:', result);
        this.display = result;

        const response = await axios.post('http://localhost:5059/api/calculations', {
          Expression: this.display,
          Result: result
        });
        console.log('API-respons:', response.data);
      } catch (error) {
        this.display = 'Error';
        console.error('API-feil:', error.message, error.response?.data);
      }
    }
  }
};
</script>

<style scoped>
@import '../style/casio.css';
</style>