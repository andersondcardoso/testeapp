import { Component } from '@angular/core';

@Component({
  selector: 'app-imc',
  templateUrl: './imc.page.html',
  styleUrls: ['./imc.page.scss'],
})
export class ImcPage {
  peso: number | null = null;
  altura: number | null = null;
  resultado: { imc: number; classificacao: string } | null = null;

  calcular() {
    if (!this.peso || !this.altura || this.altura <= 0) { this.resultado = null; return; }
    const imc = this.peso / (this.altura ** 2);
    let c = '';
    if (imc < 18.5) c = 'Abaixo do peso';
    else if (imc < 25) c = 'Peso normal';
    else if (imc < 30) c = 'Sobrepeso';
    else if (imc < 35) c = 'Obesidade I';
    else if (imc < 40) c = 'Obesidade II';
    else c = 'Obesidade III';
    this.resultado = { imc, classificacao: c };
  }
}
