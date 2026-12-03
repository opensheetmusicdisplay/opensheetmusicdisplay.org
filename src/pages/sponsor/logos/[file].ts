/**
 * The sponsor wall's logos as files of this site (/sponsor/logos/<login>.png), written at build
 * time from src/data/sponsors.ts, so the wall never makes a visitor's browser ask another host.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getSponsors, type SponsorLogo } from '../../../data/sponsors';

export const getStaticPaths = (async () => {
  const { wall } = await getSponsors();
  return wall.map((s) => ({ params: { file: s.logo.file }, props: { logo: s.logo } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const { logo } = props as { logo: SponsorLogo };
  const bytes = Uint8Array.from(atob(logo.data), (c) => c.charCodeAt(0));
  return new Response(bytes, { headers: { 'Content-Type': logo.type } });
};
