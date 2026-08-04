/* Os componentes importam CSS diretamente. Bundlers (Vite, webpack, Next)
   entendem isso; o compilador do TypeScript não. Esta declaração o silencia.

   Se o seu projeto já tem uma declaração equivalente (o vite/client dos
   projetos Vite tem), esta é redundante mas inofensiva. */

declare module '*.css';
