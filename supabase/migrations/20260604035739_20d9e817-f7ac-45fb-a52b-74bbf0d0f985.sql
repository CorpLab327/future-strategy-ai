REVOKE EXECUTE ON FUNCTION public.check_vault_email(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_vault_email(text) TO service_role;