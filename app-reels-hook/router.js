(function () {
  'use strict';

  const base = new URL('./', document.currentScript.src);
  const resources = Object.freeze({
    hooks: 'hooks-list.json',
    profiles: 'profiles.json',
    history: 'history.json'
  });
  const session = new Map();

  function resourceUrl(resource) {
    if (!Object.hasOwn(resources, resource)) {
      throw new Error('Recurso desconocido.');
    }
    return new URL(resources[resource], base);
  }

  function clone(data) {
    return JSON.parse(JSON.stringify(data));
  }

  async function get(resource) {
    const url = resourceUrl(resource);
    if (session.has(resource)) return clone(session.get(resource));

    const response = await fetch(url);
    if (!response.ok) throw new Error('No se pudo cargar el recurso.');
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Formato de recurso no válido.');
    return clone(data);
  }

  async function put(resource, data) {
    resourceUrl(resource);
    if (resource === 'hooks' || !Array.isArray(data)) {
      throw new Error('Actualización no válida.');
    }
    session.set(resource, clone(data));
    return clone(data);
  }

  window.ComienzaHoyAPI = Object.freeze({ get, put });
})();
