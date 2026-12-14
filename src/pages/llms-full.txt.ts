/**
 * Versión larga de llms.txt: todo el contenido de las páginas de problema en
 * texto plano, generado desde los mismos datos que pintan la web. Así un
 * asistente de IA puede leer las respuestas completas en una sola petición y
 * este archivo no puede quedarse desfasado respecto a lo publicado.
 */
import type { APIRoute } from 'astro';
import { BUSINESS, PLANS, MAINTENANCE, SITE_URL } from '../data/business';
import { PROBLEMAS } from '../data/problemas';

export const GET: APIRoute = () => {
  const out: string[] = [];

  out.push(`# ${BUSINESS.name}`, '', `> ${BUSINESS.description}`, '');
  out.push(
    `Lo dirige ${BUSINESS.founder} (${BUSINESS.founderUrl}). Contacto: ${BUSINESS.email}, ${BUSINESS.phoneDisplay} (teléfono y WhatsApp). Web: ${SITE_URL}`,
    '',
    'Resumen corto en ' + `${SITE_URL}/llms.txt`,
    '',
    '## Precios (IVA no incluido)',
    '',
  );
  for (const plan of PLANS) {
    out.push(`- ${plan.name}: ${plan.price ? `${plan.price} €` : plan.priceLabel}. ${plan.description}`);
  }
  out.push(`- ${MAINTENANCE.name}: ${MAINTENANCE.price} €/mes. ${MAINTENANCE.description}`, '');

  out.push('## Problemas habituales con la web de una clínica', '');

  for (const p of PROBLEMAS) {
    out.push(`### ${p.nombre}`, '', `Fuente: ${SITE_URL}/problemas/${p.slug}/`, '', p.respuesta, '');
    out.push('Síntomas:', ...p.sintomas.map((s) => `- ${s}`), '');
    out.push('Cómo comprobarlo:', ...p.comprobar.map((c, i) => `${i + 1}. ${c.title}. ${c.text}`), '');
    out.push('Causas habituales:', ...p.causas.map((c) => `- ${c.title}. ${c.text}`), '');
    out.push('Cómo se arregla:', ...p.solucion.map((c) => `- ${c.title}. ${c.text}`), '');
    out.push('Coste y plazos:', ...p.coste.map((c) => `- ${c}`), '');
    out.push('Preguntas frecuentes:', '');
    for (const f of p.faqs) out.push(`**${f.question}**`, f.answer, '');
  }

  return new Response(out.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
