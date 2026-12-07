// Classe base
class Produto {
    constructor(id, categoria, nome, detalhes, preco, imagem) {
        this.id = id;
        this.categoria = categoria;
        this.nome = nome;
        this.detalhes = detalhes;
        this.preco = preco;
        this.imagem = imagem;
    }
}

// Classes derivadas com itens embutidos
class QueijoTradicional extends Produto {
    constructor(id, nome, detalhes, preco, imagem) {
        super(id, "Queijos tradicionais", nome, detalhes, preco, imagem);
    }

    static itens = [
        {
            id: 0,
            categoria: "Queijos tradicionais",
            nome: "Queijo palito",
            detalhes: "450g – Queijo em palito artesanal",
            preco: 40.90,
            imagem: "assets/imagens/tradicionais/foto1.png"
        },
        {
            id: 1,
            categoria: "Queijos tradicionais",
            nome: "Queijo trança",
            detalhes: "450g – Pura, defumada, alho ou temperada",
            preco: 40.90,
            imagem: "assets/imagens/tradicionais/foto2.png"
        },
        {
            id: 2,
            categoria: "Queijos tradicionais",
            nome: "Queijo nozinho",
            detalhes: "450g – Tradicional artesanal",
            preco: 40.90,
            imagem: "assets/imagens/tradicionais/foto3.png"
        },
        {
            id: 3,
            categoria: "Queijos tradicionais",
            nome: "Kit trançinha",
            detalhes: "400g – Kit com tranças variadas",
            preco: 40.90,
            imagem: "assets/imagens/tradicionais/foto4.png"
        },
        {
            id: 4,
            categoria: "Queijos tradicionais",
            nome: "Queijo tipo reino",
            detalhes: "450g – Queijo tipo reino tradicional",
            preco: 50.90,
            imagem: "assets/imagens/tradicionais/foto5.png"
        },
        {
            id: 5,
            categoria: "Queijos tradicionais",
            nome: "Queijo provolone",
            detalhes: "450g – Provolone artesanal",
            preco: 40.90,
            imagem: "assets/imagens/tradicionais/foto8.png"
        },
        {
            id: 6,
            categoria: "Queijos tradicionais",
            nome: "Kit provoleto",
            detalhes: "450g – Kit de provolones especiais",
            preco: 50.90,
            imagem: "assets/imagens/tradicionais/foto9.png"
        },
        {
            id: 7,
            categoria: "Queijos tradicionais",
            nome: "Kit provolone c/ lombo",
            detalhes: "450g – Provolone com lombo defumado",
            preco: 47.90,
            imagem: "assets/imagens/tradicionais/foto10.png"
        },
        {
            id: 8,
            categoria: "Queijos tradicionais",
            nome: "Kit quatro queijos",
            detalhes: "450g – Seleção de quatro queijos",
            preco: 50.90,
            imagem: "assets/imagens/tradicionais/foto11.png"
        },
        {
            id: 9,
            categoria: "Queijos tradicionais",
            nome: "Queijo cabacinha",
            detalhes: "450g – Queijo cabacinha artesanal",
            preco: 44.00,
            imagem: "assets/imagens/tradicionais/foto12.png"
        },
        {
            id: 10,
            categoria: "Queijos tradicionais",
            nome: "Queijo minas padrão",
            detalhes: "450g – Queijo minas padrão tradicional",
            preco: 50.90,
            imagem: "assets/imagens/tradicionais/foto13.png"
        },
        {
            id: 11,
            categoria: "Queijos tradicionais",
            nome: "Queijo minas com goiabada",
            detalhes: "450g – Combinação clássica queijo e goiabada",
            preco: 50.90,
            imagem: "assets/imagens/tradicionais/foto14.png"
        },
        {
            id: 12,
            categoria: "Queijos tradicionais",
            nome: "Queijo minas",
            detalhes: "450g – Queijo minas artesanal",
            preco: 50.90,
            imagem: "assets/imagens/tradicionais/foto15.png"
        },
        {
            id: 13,
            categoria: "Queijos tradicionais",
            nome: "Queijo minas Frescal Buritis",
            detalhes: "400g – Versão light do minas frescal",
            preco: 50.90,
            imagem: "assets/imagens/tradicionais/foto16.png"
        },
        {
            id: 14,
            categoria: "Queijos tradicionais",
            nome: "Queijo trança ao vinho",
            detalhes: "450g – Trança curada no vinho",
            preco: 40.90,
            imagem: "assets/imagens/tradicionais/foto17.png"
        },
        {
            id: 15,
            categoria: "Queijos tradicionais",
            nome: "Queijo coalho barra",
            detalhes: "450g – Barra de coalho artesanal",
            preco: 40.90,
            imagem: "assets/imagens/tradicionais/foto18.png"
        },
        {
            id: 16,
            categoria: "Queijos tradicionais",
            nome: "Requeijão em barra",
            detalhes: "450g – Requeijão em formato de barra",
            preco: 40.90,
            imagem: "assets/imagens/tradicionais/foto19.png"
        }
    ];
}

class Desidratado extends Produto {
    constructor(id, nome, detalhes, preco, imagem) {
        super(id, "Desidratados", nome, detalhes, preco, imagem);
    }

    static itens = [
        {
            id: 17,
            categoria: "Desidratados",
            nome: "Chips de provolone puro",
            detalhes: "180g – Crocante e saboroso",
            preco: 37.90,
            imagem: "assets/imagens/chips_queijo/chips1.png"
        },
        {
            id: 18,
            categoria: "Desidratados",
            nome: "Chips de provolone com chimichurri",
            detalhes: "180g – Sabor com tempero especial",
            preco: 37.90,
            imagem: "assets/imagens/chips_queijo/chips2.png"
        },
        {
            id: 19,
            categoria: "Desidratados",
            nome: "Chips de provolone recheado com goiabada",
            detalhes: "180g – Goiabada e queijo",
            preco: 40.90,
            imagem: "assets/imagens/chips_queijo/chips3.png"
        },
        {
            id: 20,
            categoria: "Desidratados",
            nome: "Chips tipo gouda",
            detalhes: "180g – Sabor suave e crocante",
            preco: 47.90,
            imagem: "assets/imagens/chips_queijo/chips4.png"
        },
        {
            id: 21,
            categoria: "Desidratados",
            nome: "Chips de queijo coalho",
            detalhes: "180g – Sabor clássico do nordeste",
            preco: 37.90,
            imagem: "assets/imagens/chips_queijo/chips5.png"
        },
        {
            id: 22,
            categoria: "Desidratados",
            nome: "Chips de provolone limon pepper",
            detalhes: "180g – Sabor clássico do nordeste",
            preco: 37.90,
            imagem: "assets/imagens/chips_queijo/chips6.png"
        },
        {
            id: 23,
            categoria: "Desidratados",
            nome: "Chips de provolone com pimenta",
            detalhes: "180g – Sabor clássico do nordeste",
            preco: 37.90,
            imagem: "assets/imagens/chips_queijo/chips7.png"
        }
    ];
}

class QueijoEspecial extends Produto {
    constructor(id, nome, detalhes, preco, imagem) {
        super(id, "Queijos Especiais", nome, detalhes, preco, imagem);
    }

    static itens = [
        {
            id: 24,
            categoria: "Queijos Especiais",
            nome: "Requeijão de Búfala",
            detalhes: "180g – Crocante e saboroso",
            preco: 43.90,
            imagem: "assets/imagens/especiais/especiais1.png"
        },
        {
            id: 25,
            categoria: "Queijos Especiais",
            nome: "Queijo de búfala com requeijão",
            detalhes: "180g – Sabor com tempero especial",
            preco: 50.90,
            imagem: "assets/imagens/especiais/especiais2.png"
        },
        {
            id: 26,
            categoria: "Queijos Especiais",
            nome: "Queijo minas zero lactose",
            detalhes: "180g – Sabor com tempero especial",
            preco: 50.90,
            imagem: "assets/imagens/especiais/especiais3.png"
        },
        {
            id: 27,
            categoria: "Queijos Especiais",
            nome: "Queijo de cabra",
            detalhes: "180g – Sabor suave e crocante",
            preco: 50.90,
            imagem: "assets/imagens/especiais/especiais4.png"
        },
        {
            id: 28,
            categoria: "Queijos Especiais",
            nome: "Queijo mussarela de búfala",
            detalhes: "180g – Sabor clássico",
            preco: 53.90,
            imagem: "assets/imagens/especiais/especiais5.png"
        },
        {
            id: 29,
            categoria: "Queijos Especiais",
            nome: "Queijo palito mussarela de búfala",
            detalhes: "180g – Sabor clássico",
            preco: 43.90,
            imagem: "assets/imagens/especiais/especiais6.png"
        },
        {
            id: 30,
            categoria: "Queijos Especiais",
            nome: "Queijo palito zero lactose",
            detalhes: "180g – Sabor clássico",
            preco: 40.90,
            imagem: "assets/imagens/especiais/especiais7.png"
        },
        {
            id: 31,
            categoria: "Queijos Especiais",
            nome: "Queijo gruyere",
            detalhes: "180g – Sabor clássico",
            preco: 50.90,
            imagem: "assets/imagens/especiais/especiais8.png"
        }
    ];
}

class QueijoTrufado extends Produto {
    constructor(id, nome, detalhes, preco, imagem) {
        super(id, "Queijos trufados", nome, detalhes, preco, imagem);
    }

    static itens = [
        {
            id: 32,
            categoria: "Queijos trufados",
            nome: "Queijo recheado com requeijão, damasco e avelã",
            detalhes: "700g – Doce e cremoso",
            preco: 50.90,
            imagem: "assets/imagens/trufados/trufado1.png"
        },
        {
            id: 33,
            categoria: "Queijos trufados",
            nome: "Queijo recheado com requeijão e tomate seco",
            detalhes: "500g – Leve e aromático",
            preco: 50.90,
            imagem: "assets/imagens/trufados/trufado2.png"
        },
        {
            id: 34,
            categoria: "Queijos trufados",
            nome: "Queijo recheado com cheddar",
            detalhes: "500g – Sabor intenso",
            preco: 50.90,
            imagem: "assets/imagens/trufados/trufado3.png"
        },
        {
            id: 35,
            categoria: "Queijos trufados",
            nome: "Queijo recheado com requeijão e azeitona",
            detalhes: "800g – Salgado e marcante",
            preco: 50.90,
            imagem: "assets/imagens/trufados/trufado4.png"
        },
        {
            id: 36,
            categoria: "Queijos trufados",
            nome: "Queijo recheado com cheddar e carne seca",
            detalhes: "500g – Robusto e saboroso",
            preco: 50.90,
            imagem: "assets/imagens/trufados/trufado5.png"
        },
        {
            id: 37,
            categoria: "Queijos trufados",
            nome: "Queijo recheado com requeijão",
            detalhes: "500g – Leve e cremoso",
            preco: 50.90,
            imagem: "assets/imagens/trufados/trufado6.png"
        },
        {
            id: 38,
            categoria: "Queijos trufados",
            nome: "Queijo recheado com goiabada",
            detalhes: "500g – Goiabada cremosa",
            preco: 50.90,
            imagem: "assets/imagens/trufados/trufado7.png"
        },
        {
            id: 39,
            categoria: "Queijos trufados",
            nome: "Queijo recheado com nutella",
            detalhes: "500g – Nutella cremosa",
            preco: 55.90,
            imagem: "assets/imagens/trufados/trufado8.png"
        },
        {
            id: 40,
            categoria: "Queijos trufados",
            nome: "Queijo recheado com doce de leite",
            detalhes: "500g – Doce suave",
            preco: 50.90,
            imagem: "assets/imagens/trufados/trufado9.png"
        },
        {
            id: 41,
            categoria: "Queijos trufados",
            nome: "Queijo recheado com requeijão e carne seca",
            detalhes: "500g – Sabor irresistível",
            preco: 55.90,
            imagem: "assets/imagens/trufados/trufado11.png"
        }
    ];
}

class QueijoFino extends Produto {
    constructor(id, nome, detalhes, preco, imagem) {
        super(id, "Queijos finos", nome, detalhes, preco, imagem);
    }

    static itens = [
        {
            id: 42,
            categoria: "Queijos finos",
            nome: "Queijo canastra meia-cura",
            detalhes: "500g – Tradição mineira",
            preco: 50.90,
            imagem: "assets/imagens/queijos_finos/foto1.png"
        },
        {
            id: 43,
            categoria: "Queijos finos",
            nome: "Queijo parmesão cunha",
            detalhes: "400g – Toque marcante",
            preco: 50.90,
            imagem: "assets/imagens/queijos_finos/foto2.png"
        },
        {
            id: 44,
            categoria: "Queijos finos",
            nome: "Queijo canastra serjão",
            detalhes: "1100g – Doce mineiro",
            preco: 125.90,
            imagem: "assets/imagens/queijos_finos/foto3.png"
        },
        {
            id: 45,
            categoria: "Queijos finos",
            nome: "Kit parmesão artesanal (defumado, temperado, vinho e tradicional)",
            detalhes: "180g – Sabores variados",
            preco: 50.90,
            imagem: "assets/imagens/queijos_finos/foto4.png"
        },
        {
            id: 46,
            categoria: "Queijos finos",
            nome: "Queijo canastra moldura",
            detalhes: "1000g – Sabor autêntico da canastra",
            preco: 105.90,
            imagem: "assets/imagens/queijos_finos/foto5.png"
        },
        {
            id: 47,
            categoria: "Queijos finos",
            nome: "Queijo gorgonzola",
            detalhes: "125g – Aroma intenso",
            preco: 40.90,
            imagem: "assets/imagens/queijos_finos/foto6.png"
        },
        {
            id: 48,
            categoria: "Queijos finos",
            nome: "Queijo canastra barreirinha",
            detalhes: "1000g – Aroma intenso",
            preco: 105.90,
            imagem: "assets/imagens/queijos_finos/foto7.png"
        },
        {
            id: 49,
            categoria: "Queijos finos",
            nome: "Queijo brisa",
            detalhes: "450g – Sabor marcante, perfeito para molhos",
            preco: 60.90,
            imagem: "assets/imagens/queijos_finos/foto8.png"
        },
        {
            id: 50,
            categoria: "Queijos finos",
            nome: "Queijo canastra johnne premiado",
            detalhes: "1000g – Premiado e cheio de personalidade",
            preco: 116.00,
            imagem: "assets/imagens/queijos_finos/foto9.png"
        },
        {
            id: 51,
            categoria: "Queijos finos",
            nome: "Queijo canastra reinaldo",
            detalhes: "1000g – Autêntico sabor mineiro",
            preco: 116.00,
            imagem: "assets/imagens/queijos_finos/foto11.png"
        },
        {
            id: 52,
            categoria: "Queijos finos",
            nome: "Kit parmesão (tradicional, capa preta, defumado e temperado)",
            detalhes: "500g – Variedade para todos os paladares",
            preco: 50.90,
            imagem: "assets/imagens/queijos_finos/foto12.png"
        },
        {
            id: 53,
            categoria: "Queijos finos",
            nome: "Burrata de búfala",
            detalhes: "300g – Cremosa e sofisticada",
            preco: 46.00,
            imagem: "assets/imagens/queijos_finos/foto13.png"
        },
        {
            id: 54,
            categoria: "Queijos finos",
            nome: "Queijo morbier",
            detalhes: "500g – Clássico francês de sabor único",
            preco: 50.90,
            imagem: "assets/imagens/queijos_finos/foto14.png"
        },
        {
            id: 55,
            categoria: "Queijos finos",
            nome: "Queijo tipo brie",
            detalhes: "180g – Delicado e saboroso",
            preco: 45.90,
            imagem: "assets/imagens/queijos_finos/foto15.png"
        },
        {
            id: 56,
            categoria: "Queijos finos",
            nome: "Queijo camembert",
            detalhes: "350g – Cremoso e sofisticado",
            preco: 50.90,
            imagem: "assets/imagens/queijos_finos/foto16.png"
        },
        {
            id: 57,
            categoria: "Queijos finos",
            nome: "Queijo mussarela de búfala em bolinha (tradicional, azeitona, damasco e cereja)",
            detalhes: "250g – Frescor e versatilidade em cada bolinha",
            preco: 50.90,
            imagem: "assets/imagens/queijos_finos/foto17.png"
        },
        {
            id: 58,
            categoria: "Queijos finos",
            nome: "Queijo tipo grana",
            detalhes: "220g – Encorpado, ideal para massas",
            preco: 40.90,
            imagem: "assets/imagens/queijos_finos/foto18.png"
        },
        {
            id: 59,
            categoria: "Queijos finos",
            nome: "Colonial Serra Da Abelha",
            detalhes: "900g – Tradição tem nome",
            preco: 70.90,
            imagem: "assets/imagens/queijos_finos/foto19.jpeg"
        }
    ];
}

class Diversos extends Produto {
    constructor(id, nome, detalhes, preco, imagem) {
        super(id, "Diversos", nome, detalhes, preco, imagem);
    }

    static itens = [
        {
            id: 60,
            categoria: "Diversos",
            nome: "Presunto tenro bolinha juliatto",
            detalhes: "700g – Macio, defumado e sabor marcante",
            preco: 70.00,
            imagem: "assets/imagens/diversos/foto1.png"
        },
        {
            id: 61,
            categoria: "Diversos",
            nome: "Picanha suína",
            detalhes: "650g – Suculenta, com tempero especial",
            preco: 55.00,
            imagem: "assets/imagens/diversos/foto2.png"
        },
        {
            id: 62,
            categoria: "Diversos",
            nome: "Costelinha com queijo",
            detalhes: "450g – Ancho suíno macio e suculento",
            preco: 76.00,
            imagem: "assets/imagens/diversos/foto5.png"
        },
        {
            id: 63,
            categoria: "Diversos",
            nome: "Géleias uai",
            detalhes: "200g – Pura, defumada, c/ abacaxi, c/ hortelã, c/ damasco, c/ cereja, c/ limão, e c/ frutas vermelhas",
            preco: 26.00,
            imagem: "assets/imagens/diversos/foto6.png"
        },
        {
            id: 64,
            categoria: "Diversos",
            nome: "Manteiga de Leite caipira",
            detalhes: "200g – Cremosa e artesanal",
            preco: 31.00,
            imagem: "assets/imagens/diversos/foto7.png"
        },
        {
            id: 65,
            categoria: "Diversos",
            nome: "Mel silvestre",
            detalhes: "250g – Mel puro e natural",
            preco: 36.00,
            imagem: "assets/imagens/diversos/foto8.png"
        },
        {
            id: 66,
            categoria: "Diversos",
            nome: "Géleia de mostarda trem bão",
            detalhes: "Mostarda c/ Maracujá e Mostarda Picante",
            preco: 36.00,
            imagem: "assets/imagens/diversos/foto9.png"
        },
        {
            id: 67,
            categoria: "Diversos",
            nome: "Mel silvestre",
            detalhes: "500g – Mel puro e natural",
            preco: 44.00,
            imagem: "assets/imagens/diversos/foto10.png"
        },
        {
            id: 68,
            categoria: "Diversos",
            nome: "Mostarda jalapeño e manga defumada",
            detalhes: "200g – Sabor exótico e picante",
            preco: 36.00,
            imagem: "assets/imagens/diversos/foto11.png"
        }
    ];
}

class Salaminho extends Produto {
    constructor(id, nome, detalhes, preco, imagem) {
        super(id, "Salaminhos", nome, detalhes, preco, imagem);
    }

    static itens = [
        {
            id: 75,
            categoria: "Salaminhos",
            nome: "Lombo nobre defumado c/ pimenta biquinho",
            detalhes: "200g – Defumado artesanal, toque suave da pimenta biquinho",
            preco: 35.90,
            imagem: "assets/imagens/salaminhos/foto1.png"
        },
        {
            id: 76,
            categoria: "Salaminhos",
            nome: "Lombo nobre defumado c/ alho",
            detalhes: "200g – Sabor marcante com o toque especial do alho",
            preco: 35.90,
            imagem: "assets/imagens/salaminhos/foto2.png"
        },
        {
            id: 77,
            categoria: "Salaminhos",
            nome: "Salame italiano fatiado",
            detalhes: "200g – Receita clássica italiana, sabor intenso e equilibrado",
            preco: 40.90,
            imagem: "assets/imagens/salaminhos/foto3.png"
        },
        {
            id: 78,
            categoria: "Salaminhos",
            nome: "Salaminho c/ azeitona",
            detalhes: "200g – Combinação saborosa de salame com azeitonas selecionadas",
            preco: 35.90,
            imagem: "assets/imagens/salaminhos/foto4.png"
        },
        {
            id: 79,
            categoria: "Salaminhos",
            nome: "Lombo nobre defumado c/ pimenta calabresa",
            detalhes: "200g – Defumado intenso com o toque picante da calabresa",
            preco: 35.90,
            imagem: "assets/imagens/salaminhos/foto5.png"
        },
        {
            id: 80,
            categoria: "Salaminhos",
            nome: "Salame frango c/ azeitona",
            detalhes: "200g – Leve, saboroso e realçado com azeitonas selecionadas",
            preco: 35.90,
            imagem: "assets/imagens/salaminhos/foto6.png"
        },
        {
            id: 81,
            categoria: "Salaminhos",
            nome: "Salame frango c/ provolone",
            detalhes: "200g – Combinação única de frango suave e queijo provolone",
            preco: 35.90,
            imagem: "assets/imagens/salaminhos/foto7.png"
        },
        {
            id: 82,
            categoria: "Salaminhos",
            nome: "Lombo nobre defumado",
            detalhes: "200g – Clássico e saboroso, defumado artesanalmente",
            preco: 43.90,
            imagem: "assets/imagens/salaminhos/foto8.png"
        }
    ];
}

class Rosquinhas extends Produto {
    constructor(id, nome, detalhes, preco, imagem) {
        super(id, "Rosquinhas", nome, detalhes, preco, imagem);
    }

    static itens = [
        {
            id: 69,
            categoria: "Rosquinhas",
            nome: "Rosquinha de nata",
            detalhes: "500g – Pura c/ açúcar, pura sem açúcar e c/ canela",
            preco: 41.00,
            imagem: "assets/imagens/rosquinhas/foto1.png"
        },
        {
            id: 70,
            categoria: "Rosquinhas",
            nome: "Casadinho de goiabada",
            detalhes: "500g Combinação de goiabada e massa de rosquinha",
            preco: 41.00,
            imagem: "assets/imagens/rosquinhas/foto2.png"
        },
        {
            id: 71,
            categoria: "Rosquinhas",
            nome: "Casadinho de leite ninho",
            detalhes: "500g – Combinação saborosa de leite ninho",
            preco: 41.00,
            imagem: "assets/imagens/rosquinhas/foto3.png"
        },
        {
            id: 72,
            categoria: "Rosquinhas",
            nome: "Rosquinha de doce de leite",
            detalhes: "500g – Sabor intenso de doce de leite, crocante e deliciosa",
            preco: 41.00,
            imagem: "assets/imagens/rosquinhas/foto4.png"
        },
        {
            id: 73,
            categoria: "Rosquinhas",
            nome: "Beliscão de goiabada",
            detalhes: "500g – Levemente adocicado, crocante e saborosa",
            preco: 41.00,
            imagem: "assets/imagens/rosquinhas/foto5.png"
        },
        {
            id: 74,
            categoria: "Rosquinhas",
            nome: "Casadinho de chocolate",
            detalhes: "500g – Sabor suave de chocolate, crocante e deliciosa",
            preco: 41.00,
            imagem: "assets/imagens/rosquinhas/foto6.png"
        }
    ];
}

class Doce extends Produto {
    constructor(id, nome, detalhes, preco, imagem) {
        super(id, "Doces", nome, detalhes, preco, imagem);
    }

    static itens = [
        {
            id: 83,
            categoria: "Doces",
            nome: "Doce de leite viçosa tradicional",
            detalhes: "800g – Cremoso e tradicional, com sabor marcante",
            preco: 55.90,
            imagem: "assets/imagens/doces/foto1.png"
        },
        {
            id: 84,
            categoria: "Doces",
            nome: "Doce de leite viçosa com café, chocolate e coco",
            detalhes: "400g – Variedade de sabores: café, chocolate e coco",
            preco: 45.00,
            imagem: "assets/imagens/doces/foto2.png"
        },
        {
            id: 85,
            categoria: "Doces",
            nome: "Goiabada cascão vovó zélia",
            detalhes: "800g – Goiabada artesanal com textura rústica",
            preco: 45.90,
            imagem: "assets/imagens/doces/foto3.png"
        },
        {
            id: 86,
            categoria: "Doces",
            nome: "Bananada vovô olavo",
            detalhes: "450g – Bananada tradicional com sabor marcante",
            preco: 35.90,
            imagem: "assets/imagens/doces/foto6.png"
        },
        {
            id: 87,
            categoria: "Doces",
            nome: "Paçoca em barra delícia mineira",
            detalhes: "500g – Paçoca artesanal com textura única",
            preco: 35.90,
            imagem: "assets/imagens/doces/foto8.png"
        },
        {
            id: 88,
            categoria: "Doces",
            nome: "Bala de banana zero açúcar",
            detalhes: "500g – Sabor de banana sem açúcar",
            preco: 37.90,
            imagem: "assets/imagens/doces/foto9.png"
        },
        {
            id: 89,
            categoria: "Doces",
            nome: "Barrinha cremosa de banana",
            detalhes: "500g – Cremosa e doce, com sabor de banana",
            preco: 37.90,
            imagem: "assets/imagens/doces/foto10.png"
        },
        {
            id: 90,
            categoria: "Doces",
            nome: "Doce de leite rocca tradicional",
            detalhes: "450g – Doce de leite artesanal clássico",
            preco: 40.90,
            imagem: "assets/imagens/doces/foto14.png"
        },
        {
            id: 91,
            categoria: "Doces",
            nome: "Doce de leite rocca c/ café e coco",
            detalhes: "500g – Sabores de café e coco em doce de leite",
            preco: 40.90,
            imagem: "assets/imagens/doces/foto15.png"
        },
        {
            id: 92,
            categoria: "Doces",
            nome: "Doce de leite diet zero lactose fazenda",
            detalhes: "430g – Doce de leite diet sem lactose",
            preco: 40.90,
            imagem: "assets/imagens/doces/foto16.png"
        },
        {
            id: 93,
            categoria: "Doces",
            nome: "Doce de leite vimilk",
            detalhes: "700g – Cremoso e tradicional, com sabor marcante",
            preco: 47.90,
            imagem: "assets/imagens/doces/foto18.png"
        },
        {
            id: 94,
            categoria: "Doces",
            nome: "Bala de doce de leite serra negra",
            detalhes: "400g – Balas de doce de leite artesanais",
            preco: 40.90,
            imagem: "assets/imagens/doces/foto19.png"
        },
        {
            id: 95,
            categoria: "Doces",
            nome: "Doce pingo de leite famoso pote",
            detalhes: "370g – Doce de leite em formato de pingo",
            preco: 31.00,
            imagem: "assets/imagens/doces/foto20.png"
        },
        {
            id: 96,
            categoria: "Doces",
            nome: "Cocada prove & aprove",
            detalhes: "12un – Cocada artesanal, doce e saborosa",
            preco: 40.90,
            imagem: "assets/imagens/doces/foto21.png"
        }, {
            id: 97,
            categoria: "Doces",
            nome: "Cocada de coco com geleia de morango",
            detalhes: "620g – Cremoso e tradicional, com sabor marcante",
            preco: 45.90,
            imagem: "assets/imagens/doces/foto22.png"
        }, {
            id: 98,
            categoria: "Doces",
            nome: "Doce de leite com geleia de morango",
            detalhes: "620g – Variedade de sabores: café, chocolate e coco",
            preco: 45.90,
            imagem: "assets/imagens/doces/foto23.png"
        }, {
            id: 99,
            categoria: "Doces",
            nome: "Doce de leite com geleia de maracuja",
            detalhes: "620g – Variedade de sabores: café, chocolate e coco",
            preco: 45.90,
            imagem: "assets/imagens/doces/foto24.png"
        }
    ];

}

// Lista de produtos combinando todas as categorias
const produtos = [
    ...QueijoTradicional.itens,
    ...Desidratado.itens,
    ...QueijoEspecial.itens,
    ...QueijoTrufado.itens,
    ...QueijoFino.itens,
    ...Diversos.itens,
    ...Rosquinhas.itens,
    ...Salaminho.itens,
    ...Doce.itens
];

// Estado de filtro de busca
let termoBuscaAtual = "";

// Lista de IDs dos produtos mais vendidos (mapeados para novos IDs)
const maisVendidosIds = [
    7,   // Kit provolone c/ lombo (Queijos tradicionais)
    19,  // Chips de provolone recheado com goiabada (Desidratados)
    40,  // Queijo recheado com doce de leite (Queijos trufados)
    39,  // Queijo recheado com nutella (Queijos trufados)
    61,  // Picanha suína (Diversos)
    75,  // Lombo nobre defumado c/ pimenta biquinho (Salaminhos)
    83,  // Doce de leite viçosa tradicional (Doces)
    95   // Doce pingo de leite famoso pote (Doces)
];

// Estado do carrinho
let carrinho = new Map();

// Seletores globais
let itemsNodeList;
let cartCountEl, cartTotalEl, cartItemsEl, cartEmptyEl;
let cartTotalModalEl, checkoutBtn, checkoutBtnModal, clearCartBtn;

// Utilitários
function parseBRL(str) {
    const n = String(str)
        .replace(/\s|R\$/g, "")
        .replace(/\./g, "")
        .replace(",", ".")
        .trim();
    const v = Number(n);
    return Number.isFinite(v) ? v : 0;
}

const formatBRL = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Carrinho guardado: só ids existentes, quantidade inteira >= 1; nome, preço e foto vêm sempre do cadastro
const loadCart = () => {
    const cart = new Map();
    try {
        const cartData = localStorage.getItem("cart");
        if (!cartData) return cart;
        JSON.parse(cartData).forEach(([, entry]) => {
            const produto = produtos.find((p) => p.id === Number(entry && entry.id));
            const qty = Math.floor(Number(entry && entry.qty));
            if (!produto || !Number.isFinite(qty) || qty < 1) return;
            cart.set(String(produto.id), {
                id: produto.id,
                name: produto.nome,
                price: produto.preco,
                image: produto.imagem,
                qty
            });
        });
        return cart;
    } catch (e) {
        console.error("Erro ao carregar o carrinho do localStorage:", e);
        return new Map();
    }
};

const saveCart = (cart) => {
    try {
        const cartData = JSON.stringify([...cart]);
        localStorage.setItem("cart", cartData);
    } catch (e) {
        console.error("Erro ao salvar o carrinho no localStorage:", e);
    }
};

// ─────────────────────────────────────────────
// Vitrine: filtro, cards, seções, hero e navegação
// ─────────────────────────────────────────────
const normalizarTexto = (s) =>
    String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function getProdutosFiltrados() {
    if (!termoBuscaAtual) return produtos;

    const termo = normalizarTexto(termoBuscaAtual);
    return produtos.filter((produto) =>
        [produto.nome, produto.detalhes, produto.categoria].some((campo) =>
            normalizarTexto(campo).includes(termo)
        )
    );
}

// Cada foto tem uma versão ampliada e tratada em assets/imagens-hd (a original continua em assets/imagens)
function fotoHD(original) {
    return original.replace("assets/imagens/", "assets/imagens-hd/").replace(/.(png|jpe?g)$/i, ".webp");
}

// Falha na versão HD: volta para a original; se também falhar, usa o placeholder
function tratarErroFoto(img) {
    img.addEventListener("error", () => {
        const atual = img.getAttribute("src") || "";
        if (atual.includes("imagens-hd/") && img.dataset.orig) img.src = img.dataset.orig;
        else if (!atual.includes("placeholder.svg")) img.src = "assets/placeholder.svg";
    });
}

function definirFoto(img, original) {
    img.dataset.orig = original;
    img.src = fotoHD(original);
}

function criarBotao(classe, rotulo, texto) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = classe;
    botao.setAttribute("aria-label", rotulo);
    botao.textContent = texto;
    return botao;
}

// Card único, usado por todas as seções (nome, preço e foto vêm do cadastro sem alteração)
function criarCard(produto) {
    const artigo = document.createElement("article");
    artigo.className = "item";
    artigo.dataset.id = produto.id;
    artigo.dataset.qty = getQty(produto.id);

    const img = document.createElement("img");
    img.alt = produto.nome;
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 400;
    img.height = 400;
    tratarErroFoto(img);
    definirFoto(img, produto.imagem);

    const titulo = document.createElement("h3");
    titulo.textContent = produto.nome;

    const detalhes = document.createElement("p");
    detalhes.className = "details";
    detalhes.textContent = produto.detalhes;

    const preco = document.createElement("p");
    preco.className = "price";
    preco.textContent = formatBRL(produto.preco);

    const grupo = document.createElement("div");
    grupo.className = "btn-group";
    const remover = criarBotao("btn-remove", `Remover um ${produto.nome}`, "\u2212");
    const quantidade = document.createElement("span");
    quantidade.className = "quantity";
    quantidade.textContent = getQty(produto.id);
    const adicionar = criarBotao("btn-add", `Adicionar um ${produto.nome}`, "+");
    grupo.append(remover, quantidade, adicionar);

    adicionar.addEventListener("click", () => {
        handleQtyChange(artigo, 1, quantidade, false);
        flyToCart(img);
    });
    remover.addEventListener("click", () => handleQtyChange(artigo, -1, quantidade));

    artigo.append(img, titulo, detalhes, preco, grupo);
    return artigo;
}

function criarSecao(titulo, lista, classe) {
    const secao = document.createElement("section");
    secao.className = `secao ${classe}`;

    const h2 = document.createElement("h2");
    h2.className = "secao-titulo";
    h2.textContent = titulo;

    const corpo = document.createElement("div");
    corpo.className = "secao__body";

    const grid = document.createElement("div");
    grid.className = "itens-grid";
    const cards = lista.map(criarCard);
    cards.forEach((card) => grid.appendChild(card));

    if (classe === "secao-mais-vendidos") {
        corpo.append(grid);
    } else {
        corpo.append(criarPreview(lista, cards), grid);
    }

    secao.append(h2, corpo);
    return secao;
}

// Foto grande fixa ao lado da lista: acompanha o produto sob o mouse ou o foco
function criarPreview(lista, cards) {
    const figura = document.createElement("figure");
    figura.className = "preview";
    figura.setAttribute("aria-hidden", "true");

    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    img.loading = "lazy";
    img.width = 800;
    img.height = 1000;
    tratarErroFoto(img);
    definirFoto(img, lista[0].imagem);
    figura.appendChild(img);

    let ticket = 0;
    const mostrar = (produto) => {
        if (img.getAttribute("src") === fotoHD(produto.imagem)) return;
        const meu = ++ticket;
        img.classList.add("is-out");
        setTimeout(() => {
            if (meu !== ticket) return;
            definirFoto(img, produto.imagem);
            img.classList.remove("is-out");
        }, 140);
    };
    cards.forEach((card, i) => {
        card.addEventListener("mouseenter", () => mostrar(lista[i]));
        card.addEventListener("focusin", () => mostrar(lista[i]));
    });
    return figura;
}

function renderizarProdutos() {
    const catalogo = document.getElementById("catalogo");
    if (!catalogo) return;
    catalogo.innerHTML = "";

    const fonte = getProdutosFiltrados();
    const grupos = [];

    const destaques = fonte.filter((p) => maisVendidosIds.includes(p.id));
    if (destaques.length) grupos.push(["Mais Vendidos", destaques, "secao-mais-vendidos"]);

    [...new Set(fonte.map((p) => p.categoria))].forEach((categoria) => {
        grupos.push([
            categoria,
            fonte.filter((p) => p.categoria === categoria),
            `secao-${categoria.toLowerCase().replace(/\s/g, "-")}`
        ]);
    });

    grupos.forEach(([titulo, lista, classe], i) => {
        if (i > 0) {
            const hr = catalogo.appendChild(document.createElement("hr"));
            hr.className = "secao-divisor";
            hr.setAttribute("aria-hidden", "true");
        }
        catalogo.appendChild(criarSecao(titulo, lista, classe));
    });

    if (!grupos.length) {
        const vazio = document.createElement("p");
        vazio.className = "estado-vazio";
        vazio.textContent = "Nenhum produto encontrado. Tente outra palavra.";
        catalogo.appendChild(vazio);
    }

    itemsNodeList = document.querySelectorAll(".item");
    montarNavegacao();
}

// Fotos do hero: produtos reais do cadastro (ids de destaque)
function montarHero() {
    const alvo = document.getElementById("heroPhotos");
    if (!alvo) return;
    [83, 39, 7].forEach((id) => {
        const produto = produtos.find((p) => p.id === id);
        if (!produto) return;
        const img = document.createElement("img");
        tratarErroFoto(img);
        definirFoto(img, produto.imagem);
        img.alt = "";
        img.decoding = "async";
        img.width = 400;
        img.height = 400;
        alvo.appendChild(img);
    });
}

// Navegação fixa no topo + índice tipográfico, montados a partir das seções renderizadas
let navObserver = null;
function montarNavegacao() {
    const nav = document.getElementById("catNav");
    const indice = document.getElementById("catGrid");
    const secoes = [...document.querySelectorAll("#catalogo .secao")];
    if (!nav) return;

    nav.innerHTML = "";
    if (indice) indice.innerHTML = "";
    if (navObserver) navObserver.disconnect();
    if (!secoes.length) return;

    const links = new Map();
    const linhas = [];
    let capitulo = 0;

    secoes.forEach((sec, i) => {
        const titulo = sec.querySelector(".secao-titulo");
        const nome = titulo.textContent;
        const total = sec.querySelectorAll(".item").length;
        sec.id = `cat-${i}`;
        if (!sec.classList.contains("secao-mais-vendidos")) {
            sec.classList.toggle("secao--espelho", capitulo % 2 === 1);
            capitulo++;
        }

        const contagem = document.createElement("span");
        contagem.className = "secao-count";
        contagem.textContent = total;
        contagem.setAttribute("aria-label", `${total} ${total === 1 ? "produto" : "produtos"}`);
        titulo.appendChild(contagem);

        const aba = document.createElement("a");
        aba.href = `#cat-${i}`;
        aba.textContent = nome;
        nav.appendChild(aba);
        links.set(sec.id, aba);

        const foto = sec.querySelector(".item img");
        linhas.push({ nome, total, id: sec.id, foto: foto ? foto.getAttribute("src") : "" });
    });

    if (indice && !termoBuscaAtual) montarIndice(indice, linhas);

    navObserver = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
            if (!e.isIntersecting) return;
            links.forEach((a) => a.classList.remove("ativo"));
            const a = links.get(e.target.id);
            if (!a) return;
            a.classList.add("ativo");
            if (nav.scrollWidth > nav.clientWidth) {
                nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2, behavior: prefereMenosMovimento() ? "auto" : "smooth" });
            }
        });
    }, { rootMargin: "-20% 0px -70% 0px" });

    links.values().next().value.classList.add("ativo");
    secoes.forEach((sec) => navObserver.observe(sec));
}

// Índice grande: cada categoria é uma linha; a foto ao lado muda com o mouse
function montarIndice(alvo, linhas) {
    const miolo = document.createElement("div");
    miolo.className = "wrap indice__inner";

    const titulo = document.createElement("h2");
    titulo.className = "sr-only";
    titulo.textContent = "Categorias";

    const lista = document.createElement("ol");
    lista.className = "indice__list";

    const figura = document.createElement("figure");
    figura.className = "indice__preview";
    figura.setAttribute("aria-hidden", "true");
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    img.loading = "lazy";
    img.width = 600;
    img.height = 750;
    img.src = linhas[0].foto;
    tratarErroFoto(img);
    figura.appendChild(img);

    linhas.forEach((linha) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#${linha.id}`;
        const nome = document.createElement("span");
        nome.textContent = linha.nome;
        const n = document.createElement("small");
        n.textContent = `${linha.total} ${linha.total === 1 ? "produto" : "produtos"}`;
        a.append(nome, n);
        const trocar = () => { if (linha.foto && img.getAttribute("src") !== linha.foto) img.src = linha.foto; };
        a.addEventListener("mouseenter", trocar);
        a.addEventListener("focus", trocar);
        li.appendChild(a);
        lista.appendChild(li);
    });

    miolo.append(titulo, lista, figura);
    alvo.appendChild(miolo);
}

// Gerenciamento do carrinho
function handleQtyChange(itemEl, delta, span, triggerHighlight = true) {
    const info = readItemInfo(itemEl);
    updateCart(info.id, info.name, info.price, info.image, delta);
    span.textContent = getQty(info.id);
    syncGrid();
    renderCart(triggerHighlight);

    if (delta > 0) {
        showToast(`${info.name} adicionado à sacola!`, 'success');
    }
}

function readItemInfo(itemEl) {
    const produto = produtos.find((p) => p.id === parseInt(itemEl.dataset.id));
    return {
        id: produto.id,
        name: produto.nome,
        price: produto.preco,
        image: produto.imagem
    };
}

function updateCart(id, name, price, image, delta) {
    const current = carrinho.get(id.toString()) || { id, name, price, image, qty: 0 };
    current.qty = Math.max(0, current.qty + delta);
    if (current.qty === 0) {
        carrinho.delete(id.toString());
    } else {
        carrinho.set(id.toString(), current);
    }
    saveCart(carrinho);
}

function getQty(id) {
    return carrinho.get(id.toString())?.qty || 0;
}

function syncGrid() {
    itemsNodeList = document.querySelectorAll(".item");
    if (itemsNodeList.length > 0) {
        itemsNodeList.forEach((el) => {
            const quantitySpan = el.querySelector(".quantity");
            if (quantitySpan) {
                quantitySpan.textContent = getQty(el.dataset.id);
            }
            el.dataset.qty = getQty(el.dataset.id);
        });
    }
}

function renderCart(triggerHighlight = true) {
    let totalItems = 0;
    let totalAmount = 0;

    carrinho.forEach(({ qty, price }) => {
        totalItems += qty;
        totalAmount += price * qty;
    });

    if (cartCountEl) {
        cartCountEl.textContent = totalItems;
        document.querySelectorAll(".js-bag-count").forEach((el) => { el.textContent = totalItems; });
    }
    if (cartTotalEl) {
        cartTotalEl.textContent = formatBRL(totalAmount);
    }
    if (checkoutBtn) {
        checkoutBtn.disabled = totalItems === 0;
    }

    const cartBar = document.querySelector(".cart-bar");
    if (cartBar && triggerHighlight) {
        cartBar.classList.add("highlight");
        setTimeout(() => cartBar.classList.remove("highlight"), 300);
    }

    if (cartTotalModalEl) {
        cartTotalModalEl.textContent = formatBRL(totalAmount);
    }
    if (checkoutBtnModal) {
        checkoutBtnModal.disabled = totalItems === 0;
    }

    if (cartItemsEl) {
        cartItemsEl.innerHTML = "";
        if (totalItems === 0) {
            if (cartEmptyEl) cartEmptyEl.classList.remove("hidden");
            cartItemsEl.classList.add("hidden");
            return;
        }

        if (cartEmptyEl) cartEmptyEl.classList.add("hidden");
        cartItemsEl.classList.remove("hidden");

        carrinho.forEach((entry) => {
            const row = document.createElement("div");
            row.className = "cart-item";
            const totalItem = entry.price * entry.qty;

            const foto = document.createElement("img");
            foto.alt = entry.name;
            foto.loading = "lazy";
            foto.decoding = "async";
            tratarErroFoto(foto);
            definirFoto(foto, entry.image);

            const info = document.createElement("div");
            const nome = document.createElement("div");
            nome.className = "item-name";
            nome.textContent = entry.name;
            const unit = document.createElement("div");
            unit.className = "item-price";
            unit.textContent = `${formatBRL(entry.price)} / un.`;
            info.append(nome, unit);

            const qtd = document.createElement("div");
            qtd.className = "cart-qty";
            const dec = criarBotao("", `Diminuir uma unidade de ${entry.name}`, "\u2212");
            dec.removeAttribute("class");
            dec.dataset.action = "dec";
            const numero = document.createElement("span");
            numero.textContent = entry.qty;
            const inc = criarBotao("", `Aumentar uma unidade de ${entry.name}`, "+");
            inc.removeAttribute("class");
            inc.dataset.action = "inc";
            qtd.append(dec, numero, inc);

            const totalEl = document.createElement("div");
            totalEl.className = "item-total";
            totalEl.textContent = formatBRL(totalItem);

            const remover = criarBotao("cart-remove", `Remover ${entry.name} da sacola`, "Remover");

            row.append(foto, info, qtd, totalEl, remover);

            const incBtn = row.querySelector('[data-action="inc"]');
            const decBtn = row.querySelector('[data-action="dec"]');
            const removeBtn = row.querySelector(".cart-remove");

            if (incBtn) {
                incBtn.addEventListener("click", () => {
                    updateCart(entry.id, entry.name, entry.price, entry.image, 1);
                    syncGrid();
                    renderCart();
                });
            }
            if (decBtn) {
                decBtn.addEventListener("click", () => {
                    updateCart(entry.id, entry.name, entry.price, entry.image, -1);
                    syncGrid();
                    renderCart();
                });
            }
            if (removeBtn) {
                removeBtn.addEventListener("click", () => {
                    updateCart(entry.id, entry.name, entry.price, entry.image, -entry.qty);
                    syncGrid();
                    renderCart();
                });
            }

            cartItemsEl.appendChild(row);
        });
    }
}

function clearCart() {
    carrinho.clear();
    saveCart(carrinho);
    syncGrid();
    renderCart();
}

function finalizeOrder() {
    if (carrinho.size === 0) return;

    const cleanBRL = (val) => formatBRL(val).replace(/\u00a0/g, " ");

    let msg = "PEDIDO RECEBIDO - QUEIJOS BENAI\r\n\r\n";
    msg += "ITENS DO PEDIDO:\r\n\r\n";

    let total = 0;

    carrinho.forEach(({ name, price, qty }) => {
        const subtotal = price * qty;
        total += subtotal;

        msg += "• ITEM: " + name.toUpperCase() + "\r\n";
        msg += "  Qtd: " + qty + " x " + cleanBRL(price) + "\r\n";
        msg += "  Subtotal: " + cleanBRL(subtotal) + "\r\n";
        msg += "--------------------------------\r\n\r\n";
    });

    msg += "--------------------------------\r\n";
    msg += "TOTAL A PAGAR: " + cleanBRL(total) + "\r\n";
    msg += "--------------------------------\r\n\r\n";

    msg += "DADOS PARA PAGAMENTO (PIX):\r\n";
    msg += "Chave CNPJ: 37991243408\r\n";
    msg += "Banco: NUBANK\r\n";
    msg += "Nome: STHEVAN WELLITON \r\n\r\n";

    msg += "Mande o comprovante aqui quando fizer!\r\n\r\n";
    msg += "Obrigado pela preferência!";

    const phone = "5537991243408";
    const url = "https://api.whatsapp.com/send?phone=" + phone + "&text=" + encodeURIComponent(msg);
    const janela = window.open(url, "_blank");
    if (!janela) {
        showToast("Não foi possível abrir o WhatsApp. Libere os pop-ups e tente de novo.", "error");
        return;
    }
    janela.opener = null;

    carrinho.clear();
    saveCart(carrinho);
    syncGrid();
    renderCart();
}

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
    carrinho = loadCart();

    cartCountEl = document.getElementById("cartcount");
    cartTotalEl = document.getElementById("carttotal");
    cartItemsEl = document.getElementById("cartItems");
    cartEmptyEl = document.getElementById("cartEmpty");
    cartTotalModalEl = document.getElementById("cartTotalModal");
    checkoutBtn = document.getElementById("checkoutbtn");
    checkoutBtnModal = document.getElementById("checkoutBtnModal");
    clearCartBtn = document.getElementById("clearCart");

    montarHero();
    renderizarProdutos();

    // Busca de produtos
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        let espera;
        const aplicarBusca = () => {
            const termo = searchInput.value.trim();
            if (termo === termoBuscaAtual) return;
            termoBuscaAtual = termo;
            renderizarProdutos();
            syncGrid();
        };

        searchInput.addEventListener("input", () => {
            clearTimeout(espera);
            espera = setTimeout(aplicarBusca, 150);
        });
        searchInput.addEventListener("search", aplicarBusca);
    }

    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", () => {
            clearCart();
        });
    }
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            finalizeOrder();
        });
    }
    if (checkoutBtnModal) {
        checkoutBtnModal.addEventListener("click", () => {
            finalizeOrder();
        });
    }

    renderCart();
});

// Toast Notification System
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    container.replaceChildren();

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icone = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icone.setAttribute("viewBox", "0 0 24 24");
    icone.setAttribute("aria-hidden", "true");
    const traco = document.createElementNS("http://www.w3.org/2000/svg", "path");
    traco.setAttribute("d", "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z");
    icone.appendChild(traco);
    const texto = document.createElement("span");
    texto.textContent = message;
    toast.append(icone, texto);
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = "fadeOut 0.3s forwards";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Fly to Cart Animation
const prefereMenosMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function flyToCart(sourceImg) {
    const cartTarget = document.querySelector('.cart-bar');
    if (!cartTarget || !sourceImg || prefereMenosMovimento()) return;

    const clone = sourceImg.cloneNode();
    const rect = sourceImg.getBoundingClientRect();
    const targetRect = cartTarget.getBoundingClientRect();

    clone.style.position = 'fixed';
    clone.style.left = `${rect.left}px`;
    clone.style.top = `${rect.top}px`;
    clone.style.width = `${rect.width}px`;
    clone.style.height = `${rect.height}px`;
    clone.style.zIndex = '9999';
    clone.style.borderRadius = '50%';
    clone.style.opacity = '0.8';
    clone.style.transition = 'all 0.3s cubic-bezier(0.2, 1, 0.3, 1)';
        clone.style.pointerEvents = 'none';
    clone.setAttribute('aria-hidden', 'true');

    document.body.appendChild(clone);

    void clone.offsetWidth;

    const targetX = targetRect.left + (targetRect.width / 2) - (rect.width / 4);
    const targetY = targetRect.top + (targetRect.height / 2) - (rect.height / 4);

    clone.style.transform = `translate(${targetX - rect.left}px, ${targetY - rect.top}px) scale(0.1)`;
    clone.style.opacity = '0';

    setTimeout(() => {
        clone.remove();
        cartTarget.animate([
            { scale: 1 },
            { scale: 1.06 },
            { scale: 1 }
        ], { duration: 200 });
    }, 300);
}

// Mantém o carrinho em dia ao voltar pelo histórico ou ao mexer em outra aba
function recarregarCarrinho() {
    carrinho = loadCart();
    syncGrid();
    renderCart(false);
}
window.addEventListener("pageshow", (e) => { if (e.persisted) recarregarCarrinho(); });
window.addEventListener("storage", (e) => { if (e.key === "cart") recarregarCarrinho(); });
