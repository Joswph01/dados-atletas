class Atleta{
  constructor(nome, idade, peso, altura, notas){
    this.nome = nome;
    this.idade = idade;
    this.peso = peso;
    this.altura = altura;
    this.notas = notas;
  } 
  calculaCategoria(){
    
    if(this.idade > 30 || this.idade < 9){
      return "Sem categoria";
      
    }   else if(this.idade >= 16){
          return "Adulto"
    }       else if(this. idade >= 14){
              return "Intermediário";
              
    }           else if(this.idade >= 12){
                  return "Juvenil";
   }                else{ 
                      return "Infantil";
   }
  }
  calculaIMC(){
    
     return  this.peso/(this.altura * this.altura);
     
  }
  calculaMediaValida(){
    this.notas.sort((a, b) => a - b);

      const notasValidas = this.notas.slice(1,this.notas.length - 1);
      const soma = notasValidas.reduce((acc,nota) => acc + nota,0);
      return soma / notasValidas.length;

      }
      
  
    obtemNomeAtleta(){
      console.log(`Nome: ${this.nome}`);
      return this.nome;
    }
    obtemIdadeAtleta(){
      console.log(`Idade: ${this.idade}`);
      return this.idade;
    }
    obtemPesoAtleta(){
      console.log(`Peso: ${this.peso}`);
      return this.peso;
    }
    obtemNotasAtleta(){
      console.log(`Notas: ${this.notas}`);
      return this.notas;
    }
    obtemCategoria(){
      const categoria = this.calculaCategoria();
      console.log(`categoria: ${categoria}`);
      return categoria;
    }
    obtemIMC(){
      const imc = this.calculaIMC();
      console.log(`IMC: ${imc.toFixed(2)}`)
      return imc;
    }
    obtemMediaValida(){
      const media = this.calculaMediaValida();
      console.log(`Média válida: ${media.toFixed(2)}`)
      return media;
    }

    
}

const atleta = new Atleta("Cesar Abascal",
    30, 80, 1.70,
    [10, 9.34, 8.42, 10, 7.88]);

    
      atleta.obtemNomeAtleta();
      atleta.obtemIdadeAtleta();
      atleta.obtemPesoAtleta();
      atleta.obtemNotasAtleta();
      atleta.obtemCategoria();
      atleta.obtemIMC();
      atleta.obtemMediaValida();