import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jovifxbesbmossnyyngx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpvdmlmeGJlc2Jtb3Nzbnl5bmd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQzMzM5NjIsImV4cCI6MjA4OTkwOTk2Mn0.YMnPASmfAyc2zn4nBabzrxEuGI1sCPKAV2iJ-19T5G4'

export const supabase = createClient(supabaseUrl, supabaseKey)
