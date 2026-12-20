import { useState } from 'react';
import {
  AppBar, Box, Button, Card, CardContent, Chip, Container, Grid, IconButton,
  Stack, Toolbar, Typography, useMediaQuery, useTheme, Drawer, List, ListItemButton,
  ListItemText, TextField, MenuItem
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TempleHinduIcon from '@mui/icons-material/TempleHindu';
import StorefrontIcon from '@mui/icons-material/Storefront';
import CampaignIcon from '@mui/icons-material/Campaign';
import SchoolIcon from '@mui/icons-material/School';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import GroupsIcon from '@mui/icons-material/Groups';
import PlaceIcon from '@mui/icons-material/Place';
import SendIcon from '@mui/icons-material/Send';

type Language = 'en' | 'te';

const content = {
  en: {
    tagline: 'Our Village, Our People, Our Culture',
    heroTitle: 'Our Village, Our Pride!',
    heroText: 'Connecting our people, celebrating our culture and building a better community together.',
    explore: 'Explore the village', contribute: 'Share an update',
    sectionTitle: 'Explore Chandanamudi', sectionSub: 'Everything that brings our community together.',
    about: 'About our village', aboutText: 'Discover Chandanamudi — its story, traditions, people and places. We are building this space together, with information verified by our community.',
    updates: 'Community updates', updatesSub: 'Important information shared by the village community.',
    contributeTitle: 'Your village needs your voice', contributeText: 'Have a photo, announcement, local business detail or achievement to share? Send it to the community team for review.',
    name: 'Your name', email: 'Email or phone (optional)', type: 'What would you like to share?', message: 'Your message', submit: 'Send for review',
    footer: 'A community-created information portal. Not an official government website.'
  },
  te: {
    tagline: 'మన ఊరు · మన ప్రజలు · మన సంస్కృతి',
    heroTitle: 'మన ఊరు.. మన గర్వం!',
    heroText: 'మన ప్రజలను కలుపుతూ, మన సంస్కృతిని గౌరవిస్తూ, మంచి సమాజాన్ని నిర్మిద్దాం.',
    explore: 'మన గ్రామాన్ని చూడండి', contribute: 'సమాచారం పంచుకోండి',
    sectionTitle: 'మన చందనమూడి', sectionSub: 'మన గ్రామాన్ని కలిపి ఉంచే విషయాలు.',
    about: 'మన గ్రామం గురించి', aboutText: 'చందనమూడి చరిత్ర, సంప్రదాయాలు, ప్రజలు మరియు ముఖ్యమైన ప్రదేశాలను తెలుసుకోండి. సమాజం ద్వారా ధృవీకరించిన సమాచారంతో ఈ వెబ్‌సైట్‌ను నిర్మిద్దాం.',
    updates: 'గ్రామ సమాచారం', updatesSub: 'గ్రామ ప్రజలు పంచుకునే ముఖ్యమైన సమాచారం.',
    contributeTitle: 'మన గ్రామం కోసం మీ వంతు సహకారం', contributeText: 'ఫోటో, ప్రకటన, స్థానిక వ్యాపార వివరాలు లేదా విజయం పంచుకోవాలనుకుంటున్నారా? పరిశీలన కోసం పంపండి.',
    name: 'మీ పేరు', email: 'ఈమెయిల్ లేదా ఫోన్ (ఐచ్ఛికం)', type: 'ఏ సమాచారం పంచుకోవాలనుకుంటున్నారు?', message: 'మీ సందేశం', submit: 'పరిశీలనకు పంపండి',
    footer: 'సమాజం కోసం రూపొందించిన సమాచార వెబ్‌సైట్. ఇది అధికారిక ప్రభుత్వ వెబ్‌సైట్ కాదు.'
  }
};

const sections = [
  { icon: <TempleHinduIcon />, en: 'Temples & festivals', te: 'దేవాలయాలు & పండుగలు', descEn: 'Local traditions, celebrations and event details.', descTe: 'స్థానిక సంప్రదాయాలు, వేడుకలు మరియు కార్యక్రమాలు.' },
  { icon: <StorefrontIcon />, en: 'Local businesses', te: 'స్థానిక వ్యాపారాలు', descEn: 'Find shops, services and local professionals.', descTe: 'దుకాణాలు, సేవలు మరియు స్థానిక నిపుణుల వివరాలు.' },
  { icon: <CampaignIcon />, en: 'News & announcements', te: 'వార్తలు & ప్రకటనలు', descEn: 'Community notices and useful public updates.', descTe: 'గ్రామ ప్రకటనలు మరియు ముఖ్యమైన సమాచారం.' },
  { icon: <SchoolIcon />, en: 'Education & jobs', te: 'విద్య & ఉద్యోగాలు', descEn: 'Learning resources, achievements and opportunities.', descTe: 'విద్యా సమాచారం, విజయాలు మరియు అవకాశాలు.' },
  { icon: <PhotoLibraryIcon />, en: 'Photo gallery', te: 'ఫోటో గ్యాలరీ', descEn: 'Memories and moments from our village.', descTe: 'మన గ్రామంలోని జ్ఞాపకాలు మరియు విశేషాలు.' },
  { icon: <GroupsIcon />, en: 'Our people', te: 'మన ప్రజలు', descEn: 'Stories, achievements and community connections.', descTe: 'కథలు, విజయాలు మరియు మన సమాజ అనుబంధాలు.' }
];

function App() {
  const [lang, setLang] = useState<Language>('en');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down('md'));
  const t = content[lang];
  const nav = lang === 'en'
    ? ['Home', 'About', 'Community', 'Local businesses', 'Gallery', 'Contact']
    : ['హోమ్', 'గ్రామం గురించి', 'సమాజం', 'వ్యాపారాలు', 'గ్యాలరీ', 'సంప్రదించండి'];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setDrawerOpen(false);
  };

  return (
    <Box>
      <AppBar position="sticky" elevation={0} color="inherit" sx={{ borderBottom: '1px solid #e7ebe6' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 76, gap: 2 }}>
            <Box sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => scrollTo('home')}>
              <Typography fontWeight={800} color="primary" fontSize={{ xs: 19, sm: 23 }}>చందనమూడి</Typography>
              <Typography variant="caption" color="text.secondary" letterSpacing={1.2}>CHANDANAMUDI VILLAGE</Typography>
            </Box>
            {!mobile && <Stack direction="row" spacing={1}>
              {nav.map((item, i) => <Button key={item} color="inherit" size="small" onClick={() => scrollTo(['home','about','community','business','gallery','contact'][i])}>{item}</Button>)}
            </Stack>}
            <Button size="small" variant="outlined" onClick={() => setLang(lang === 'en' ? 'te' : 'en')}>{lang === 'en' ? 'తెలుగు' : 'English'}</Button>
            {mobile && <IconButton onClick={() => setDrawerOpen(true)} aria-label="Open navigation"><MenuIcon /></IconButton>}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 270, p: 2 }}>
          <Typography variant="h6" color="primary" sx={{ mb: 2 }}>Chandanamudi</Typography>
          <List>{nav.map((item, i) => <ListItemButton key={item} onClick={() => scrollTo(['home','about','community','business','gallery','contact'][i])}><ListItemText primary={item} /></ListItemButton>)}</List>
        </Box>
      </Drawer>

      <Box id="home" sx={{ color: 'white', background: 'linear-gradient(115deg, rgba(12,48,34,.94), rgba(23,77,56,.78)), url(https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85) center/cover', py: { xs: 9, md: 15 } }}>
        <Container maxWidth="lg">
          <Chip label="TIRUPATI DISTRICT · ANDHRA PRADESH" sx={{ color: 'white', borderColor: 'rgba(255,255,255,.55)', mb: 3 }} variant="outlined" />
          <Typography variant="h2" fontWeight={800} sx={{ fontSize: { xs: 38, md: 64 }, maxWidth: 760, lineHeight: 1.15 }}>{t.heroTitle}</Typography>
          <Typography variant="h6" sx={{ mt: 2, maxWidth: 650, fontWeight: 400, color: '#e2eee6', lineHeight: 1.7 }}>{t.heroText}</Typography>
          <Typography sx={{ mt: 1, color: '#e2eee6' }}>{t.tagline}</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, alignItems: 'flex-start' }}>
            <Button variant="contained" color="secondary" size="large" endIcon={<ArrowForwardIcon />} onClick={() => scrollTo('community')}>{t.explore}</Button>
            <Button variant="outlined" size="large" sx={{ color: 'white', borderColor: 'white' }} onClick={() => scrollTo('contact')}>{t.contribute}</Button>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Box id="community" sx={{ textAlign: 'center', mb: 5 }}>
          <Typography color="primary" fontWeight={700} variant="overline">OUR COMMUNITY</Typography>
          <Typography variant="h3" fontWeight={800} sx={{ fontSize: { xs: 29, md: 40 } }}>{t.sectionTitle}</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>{t.sectionSub}</Typography>
        </Box>
        <Grid container spacing={2.5}>
          {sections.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={item.en}>
              <Card variant="outlined" sx={{ height: '100%', transition: '.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 3, borderColor: 'primary.main' } }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 3, display: 'grid', placeItems: 'center', bgcolor: '#eaf2ec', color: 'primary.main', mb: 2 }}>{item.icon}</Box>
                  <Typography variant="h6" fontWeight={700}>{lang === 'en' ? item.en : item.te}</Typography>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>{lang === 'en' ? item.descEn : item.descTe}</Typography>
                  <Button sx={{ mt: 2, px: 0 }} endIcon={<ArrowForwardIcon />} onClick={() => scrollTo(index === 1 ? 'business' : index === 4 ? 'gallery' : 'about')}>{lang === 'en' ? 'Explore' : 'చూడండి'}</Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={4} alignItems="center" sx={{ mt: 7 }} id="about">
          <Grid item xs={12} md={6}>
            <Box component="img" src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85" alt="Green countryside landscape" sx={{ width: '100%', height: 340, objectFit: 'cover', borderRadius: 4 }} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Chip icon={<PlaceIcon />} label="Chandanamudi · Tirupati District" color="success" variant="outlined" />
            <Typography variant="h3" fontWeight={800} sx={{ mt: 2, fontSize: { xs: 29, md: 38 } }}>{t.about}</Typography>
            <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>{t.aboutText}</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>Village history, exact location, population and public facilities will be added after local verification.</Typography>
          </Grid>
        </Grid>

        <Box sx={{ mt: 9, p: { xs: 3, md: 5 }, bgcolor: '#edf3ee', borderRadius: 4 }} id="business">
          <Stack direction="row" spacing={2} alignItems="center">
            <StorefrontIcon color="primary" fontSize="large" />
            <Box>
              <Typography variant="h4" fontWeight={800}>{lang === 'en' ? 'Support local businesses' : 'స్థానిక వ్యాపారాలను ప్రోత్సహించండి'}</Typography>
              <Typography color="text.secondary">{lang === 'en' ? 'A directory of shops and services will appear here after listings are verified.' : 'ధృవీకరించిన దుకాణాలు మరియు సేవల వివరాలు ఇక్కడ అందుబాటులో ఉంటాయి.'}</Typography>
            </Box>
          </Stack>
        </Box>

        <Box id="gallery" sx={{ mt: 8 }}>
          <Typography variant="h4" fontWeight={800}>{lang === 'en' ? 'Village gallery' : 'మన గ్రామ ఫోటోలు'}</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>{lang === 'en' ? 'We will add real photos shared by villagers, with permission.' : 'గ్రామ ప్రజల అనుమతితో నిజమైన ఫోటోలను ఇక్కడ చేర్చుతాము.'}</Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {['photo-1500382017468-9049fed747ef','photo-1470770841072-f978cf4d019e','photo-1518837695005-2083093ee35b'].map((photo) => (
              <Grid item xs={12} sm={4} key={photo}>
                <Box component="img" src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=800&q=80`} sx={{ width: '100%', height: 210, objectFit: 'cover', borderRadius: 3 }} alt="Countryside gallery placeholder" />
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box id="contact" sx={{ mt: 9, maxWidth: 760, mx: 'auto' }}>
          <Box textAlign="center" sx={{ mb: 3 }}>
            <Typography variant="h4" fontWeight={800}>{t.contributeTitle}</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>{t.contributeText}</Typography>
          </Box>
          {sent ? <Chip color="success" label="Thank you! Demo form submitted locally. Connect a backend to receive submissions." /> :
            <Stack component="form" spacing={2} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <TextField label={t.name} required fullWidth />
              <TextField label={t.email} fullWidth />
              <TextField select label={t.type} defaultValue="Village news">
                {['Village news','Local business','Photo or video','Achievement','Suggestion','Other'].map(x => <MenuItem key={x} value={x}>{x}</MenuItem>)}
              </TextField>
              <TextField label={t.message} required multiline minRows={4} fullWidth />
              <Button type="submit" variant="contained" size="large" endIcon={<SendIcon />} sx={{ alignSelf: 'flex-start' }}>{t.submit}</Button>
            </Stack>}
        </Box>
      </Container>

      <Box sx={{ bgcolor: '#123b2b', color: 'white', py: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="h6" fontWeight={800}>చందనమూడి · CHANDANAMUDI</Typography>
          <Typography variant="body2" sx={{ color: '#d0dfd5', mt: 1 }}>మన ఊరు · మన ప్రజలు · మన సంస్కృతి</Typography>
          <Typography variant="caption" sx={{ display: 'block', color: '#c0d2c6', mt: 2 }}>{t.footer}</Typography>
          <Typography variant="caption" sx={{ display: 'block', color: '#c0d2c6', mt: 1 }}>© {new Date().getFullYear()} Chandanamudi Community</Typography>
        </Container>
      </Box>
    </Box>
  );
}

export default App;
