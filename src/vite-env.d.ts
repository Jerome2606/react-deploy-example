/// <reference types="vite/client" />

// Déclaration pour les CSS Modules
declare module "*.module.css" {
  const classes: { [key: string]: string };
  export default classes;
}
