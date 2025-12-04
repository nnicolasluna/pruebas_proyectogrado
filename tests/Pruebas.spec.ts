import { test, expect } from '@playwright/test';

test('CU-01: Conexión con el Backend', async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.getByRole('button', { name: 'refresh Actualizar' }).click();
  await page.locator('div').filter({ hasText: 'Servicio Conectado' }).nth(4).click();
});
test('CU-02: Conexión con el dispositivo', async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.getByRole('heading', { name: 'smartphone Dispositivo' }).click();
  await page.getByText('Marca').click();
  await page.getByText('Modelo').click();
  await page.getByText('Android', { exact: true }).click();
  });
  test('CU-03: Escaneo de datos del dispositivo', async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.getByRole('button', { name: 'search Escanear Archivos' }).click();
  await page.getByText('imageImágenes').click();
  await page.getByText('videocamVideos').click();
  await page.getByText('audiotrackAudio').click();
  await page.getByText('descriptionDocumentos').click();
  await page.getByText('folderOtros').click();
  await page.getByRole('button', { name: 'search Iniciar Escaneo' }).click();
  await page.getByRole('heading', { name: 'analytics Resultados del' }).click();
  await page.getByText('Total de Archivos').click();
  await page.getByRole('paragraph').filter({ hasText: 'Audio' }).click();
  await page.getByRole('paragraph').filter({ hasText: 'Documentos' }).click();
  await page.getByText('Imagenes').click();
  await page.getByRole('paragraph').filter({ hasText: 'Otros' }).click();
  await page.getByRole('paragraph').filter({ hasText: 'Videos' }).click();
  await page.getByRole('button', { name: 'expand_more Ver Lista de' }).click();
  await page.getByRole('columnheader', { name: 'Nombre' }).click();
  await page.getByRole('columnheader', { name: 'Tipo' }).click();
  await page.getByRole('columnheader', { name: 'Tamaño' }).click();
  await page.getByRole('columnheader', { name: 'Fecha' }).click();
  await page.getByRole('columnheader', { name: 'Ruta' }).click();
  await page.getByText('Mostrando 1 - 10 de').click();
});
test('CU-04: Extracción de archivos del dispositivo', async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.getByRole('button', { name: 'download Extraer Archivos' }).click();
  await page.getByText('audiotrackAudio').click();
  await page.getByRole('button', { name: 'download Iniciar Extracción' }).click();
});
test('CU-05: Extracción de llamadas del dispositivo', async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.getByRole('button', { name: 'download Extraer Archivos' }).click();
  await page.getByText('Solo Extraer Llamadas').click();
  await page.getByRole('button', { name: 'phone Extraer Llamadas' }).click();
  await page.getByRole('heading', { name: 'check_circle Llamadas Extraí' }).click();
  await page.getByText('Evaluación creada:').click();
  await page.getByRole('link', { name: 'visibility Ver Llamadas Extra' }).click();
  await page.getByRole('heading', { name: 'Registro de Llamadas' }).click();
});
test('CU-06: Listado de evaluaciones realizadas', async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.getByRole('link', { name: 'Evaluaciones' }).click();
  await page.getByRole('heading', { name: 'Historial de Evaluaciones' }).click();
  await page.getByRole('columnheader', { name: 'ID', exact: true }).click();
  await page.getByRole('columnheader', { name: 'Fecha' }).click();
  await page.getByRole('columnheader', { name: 'Dispositivo' }).click();
  await page.getByRole('columnheader', { name: 'Versión Android' }).click();
  await page.getByRole('columnheader', { name: 'Archivos' }).click();
  await page.getByRole('button', { name: 'Actualizar' }).click();
});