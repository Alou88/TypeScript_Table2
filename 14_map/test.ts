//La fonction map est un fonction qui permet de transformer chaque élément d'un tableau en appliquant une fonction à chacun d'eux.

//pourquoi l'utiliser ? : Pour transformer les données sans modifier le tableau original Pour créer des tableaux filtrés ou enrichis (ex : extraire des noms, ajouter des propriétés) Pour éviter les boucles for répétitives et rendre ton code plus lisible

const nombres: number[] = [2, 4, 1, 5,8];

const addition4: Number[] = nombres.map((nombre:number)=>nombre + 4);

console.log(addition4);



const utilisateurs:Array<{nom:string, age:number}> = [
    {nom:"Ndiaye",age:24},
    {nom:"Sarr",age:30},
    {nom:"Diop",age:28}
]

const nomsUtilisateurs = utilisateurs.map((utilisateur)=>utilisateur.nom);
console.log(nomsUtilisateurs);


