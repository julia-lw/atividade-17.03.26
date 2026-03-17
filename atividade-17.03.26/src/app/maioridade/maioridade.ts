import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-maioridade',
  imports: [ FormsModule, CommonModule ],
  templateUrl: './maioridade.html',
  styleUrl: './maioridade.css',
})
export class Maioridade {
  idade: number = 0;
  maioridade: String = '';
  calcularIdade() {
    if (this.idade > 0) {
    if (this.idade > 17) {
        this.maioridade = "Você é maior de idade 👍";
      }
      else if (this.idade < 18) {
        this.maioridade = "Você é menor de idade 🍭";
      } else {
        this.maioridade = "Valor inválido ❌";
      }
    }
  }
}