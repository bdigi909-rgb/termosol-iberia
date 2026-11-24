CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  nombre text NOT NULL,
  telefono text NOT NULL,
  codigo_postal text NOT NULL,
  tipo_vivienda text NOT NULL,
  tiene_buhardilla boolean NOT NULL DEFAULT false,
  zona_estimada text,
  superficie integer,
  kwh_estimado integer,
  source text NOT NULL DEFAULT 'landing'
);

GRANT INSERT ON public.leads TO anon, authenticated;
GRANT ALL ON public.leads TO service_role;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous lead insert"
  ON public.leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);