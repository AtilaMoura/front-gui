import catalogo from '@/app/data/catalogo_ps2_isos.json';

export interface Jogo {
    id:number
    nome: string;
    imagem: string;
}

export const GameService = {
    async getGames(): Promise<Jogo[]> {
        return new Promise((resolve)=> {
            setTimeout(() => {
                resolve(catalogo.jogos);
            }, 500)
        })
    },

    async searchGame(query: string): Promise<Jogo[]> {
    const allGames = await this.getGames();
    return allGames.filter(j =>
        j.nome.toLowerCase().includes(query.toLowerCase())
    )
}
}

