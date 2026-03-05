
type adapterPostArgs = {
    body: string;
    id: number;
    userId: number;
    title: string;
}

/**
 * @description Esta función se encarga de normalizar los datos que vienen de una peticion fetch para así mantener la estructura del modelo, este es un ejemplo basico pero se puede extender si los datos estan en un formato diferente al que se necesita o por si se necesita cambiar de proveedor o la api se actualiza, solo se debe modificar el adapter
 * @param data Objecto a recibir que viene de una peticion fetch
 * @returns El objeto parseado o normalizado
 */
export const adapterPost = (data: adapterPostArgs[]) => {
    return data.map((post) => (
        {
            body: post.body,
            title: post.title
        }
    ))
}