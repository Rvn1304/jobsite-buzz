-- Migration 03: Add QR Code Image support to jobs table
ALTER TABLE public.jobs ADD COLUMN qr_code TEXT;
