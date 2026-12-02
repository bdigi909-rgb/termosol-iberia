-- Pending: apply through Lovable's migration tool when the database connection is restored.
ALTER TABLE public.leads
  ADD COLUMN es_propietario text,
  ADD COLUMN tiene_desvan text,
  ADD COLUMN acceso_desvan text,
  ADD COLUMN aislamiento_existente text,
  ADD COLUMN anio_construccion text,
  ADD COLUMN superficie_desvan text,
  ADD COLUMN calefaccion text,
  ADD COLUMN horario_llamada text,
  ADD COLUMN municipio text,
  ADD COLUMN email text;
COMMENT ON COLUMN public.leads.tiene_buhardilla IS 'DEPRECATED: replaced by tiene_desvan; retained for existing records and compatibility.';
UPDATE public.leads SET tiene_desvan = CASE WHEN tiene_buhardilla THEN 'Sí' ELSE 'No' END WHERE tiene_desvan IS NULL;
