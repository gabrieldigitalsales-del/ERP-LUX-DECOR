/** Produtos ativos do mostruário e estoque geral podem entrar no PDV.
 * A disponibilidade física e reservas são verificadas no carrinho e checkout.
 */
export const eligibleForPdv = product => Boolean(product && product.active !== false);
export const pdvProducts = products => (Array.isArray(products)?products:[]).filter(eligibleForPdv);
