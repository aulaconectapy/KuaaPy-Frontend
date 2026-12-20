"use client";

import Link from "next/link";
import { Box, Container, Paper, Stack, Typography } from "@mui/material";

export default function PublicInfoPage({ eyebrow, title, intro, sections, updated }) {
  return (
    <Box sx={{ minHeight: "65vh", bgcolor: "#F8FAFC", py: { xs: 3, md: 7 } }}>
      <Container maxWidth="md">
        <Box sx={{ mb: 4 }}>
          <Typography component="p" sx={{ color: "#0038A8", fontWeight: 800, letterSpacing: ".1em", fontSize: ".8rem", textTransform: "uppercase" }}>{eyebrow}</Typography>
          <Typography component="h1" sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, fontWeight: 900, color: "#0F172A", mt: 1, mb: 2, lineHeight: 1.15 }}>{title}</Typography>
          <Typography sx={{ color: "#475569", fontSize: "1.05rem", lineHeight: 1.8 }}>{intro}</Typography>
          {updated && <Typography sx={{ color: "#64748B", fontSize: ".85rem", mt: 2 }}>Última actualización: {updated}</Typography>}
        </Box>
        <Paper component="article" elevation={0} sx={{ border: "1px solid #E2E8F0", borderRadius: 3, p: { xs: 3, md: 5 } }}>
          <Stack spacing={4}>
            {sections.map((section, index) => (
              <Box component="section" key={section.title} aria-labelledby={`section-${index}`}>
                <Typography id={`section-${index}`} component="h2" sx={{ fontSize: "1.18rem", fontWeight: 800, color: "#0F172A", mb: 1.5 }}>{section.title}</Typography>
                {section.paragraphs?.map((paragraph, i) => (
                  <Typography component="p" key={i} sx={{ color: "#334155", lineHeight: 1.85, mb: 1.5, overflowWrap: "anywhere" }}>{paragraph}</Typography>
                ))}
                {section.items && <Box component="ul" sx={{ pl: 3, m: 0, color: "#334155" }}>
                  {section.items.map((item, i) => <Typography component="li" key={i} sx={{ lineHeight: 1.85, mb: 0.7 }}>{item}</Typography>)}
                </Box>}
                {section.email && <Typography component="p" sx={{ mt: 1.5, color: "#334155" }}>
                  Correo: <Box component="a" href={`mailto:${section.email}`} sx={{ color: "#0038A8", fontWeight: 700 }}>{section.email}</Box>
                </Typography>}
                {section.phone && <Typography component="p" sx={{ mt: 1, color: "#334155" }}>
                  Teléfono: <Box component="a" href="tel:+595986346921" sx={{ color: "#0038A8", fontWeight: 700 }}>{section.phone}</Box>
                </Typography>}
              </Box>
            ))}
          </Stack>
        </Paper>
        <Stack direction="row" flexWrap="wrap" gap={2} sx={{ mt: 3 }}>
          {[["Inicio", "/"], ["Privacidad", "/privacidad"], ["Términos de uso", "/terminos"], ["Contacto", "/contacto"]].map(([label, href]) => (
            <Box key={href} component={Link} href={href} sx={{ color: "#0038A8", fontSize: ".9rem", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>{label}</Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
