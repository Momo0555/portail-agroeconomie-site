
import { createClient } from '@supabase/supabase-js';

// Clés fournies par l'utilisateur pour la connexion directe
const supabaseUrl = 'https://psnmzbnpevjjotsrvxmi.supabase.co';
const supabaseAnonKey = 'sb_publishable_6iJAakWr713yAmJL0gI2Dw_ajmZXvl6';

// On considère que Supabase est configuré si les clés sont présentes
export const isSupabaseConfigured = 
  supabaseUrl.includes('supabase.co') && 
  supabaseAnonKey.length > 10;

// Initialisation du client Supabase
export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createClient('https://placeholder.url.supabase.co', 'placeholder-key');

/**
 * Upload un fichier vers le bucket 'agro-resources'
 * @param file Le fichier à uploader
 * @param folder Le dossier de destination
 */
export const uploadFile = async (file: File, folder: string) => {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase n'est pas configuré. Veuillez vérifier vos clés API.");
  }

  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
  const filePath = `${folder}/${fileName}`;

  const { data, error } = await supabase.storage
    .from('agro-resources')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) {
    console.error("Erreur Storage:", error);
    throw error;
  }

  const { data: { publicUrl } } = supabase.storage
    .from('agro-resources')
    .getPublicUrl(filePath);

  return publicUrl;
};
