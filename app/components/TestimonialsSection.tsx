"use client";
import React, { useRef, useEffect, useState } from 'react';
import { 
  Typography, 
  Box, 
  Container,
  Grid,
  Divider,
  Avatar,
  Tabs,
  Tab
} from '@mui/material';
import { motion, useAnimation } from 'framer-motion';

// Real LinkedIn testimonials data
const testimonialData = [
  {
    id: 1,
    name: "Allan Zimmermann",
    title: "CTO",
    company: "OpenIAP | EuSopht",
    quote: `I've worked with Nabeel twice now, and both times he's impressed me.

First at EuSopht, where he was lead developer on an AI platform pulling knowhow out of CRM data, helping companies understand how they stack up against competitors and who their real customers actually are. Big scope, and he handled it well.

That was enough for me to bring him on at OpenIAP ApS. He helped us rewrite a large, messy Angular app into Svelte 5, while also keeping our TypeScript/MongoDB backend moving. Later he got his hands dirty on a serverless platform we were building in Rust.

He always take notes. Never asked the same question twice. When I gave him feedback, he actually learned and changed. Fast. And when he has feedback for me, he was right. You learn to listen to Nabeel.

He's one of those people who makes a team better just by being in it.`,
    avatar: "",
    category: "fullstack"
  },
   {
    id: 2,
    name: "Muhammad Owais Akbar",
    title: "Managing Director",
    company: "EuSopht",
    quote: "I worked with Nabeel for over a year at EuSopht, where he consistently stood out for his ability to quickly adapt to new technologies and stay ahead in the software and AI space. Curious, proactive, and always exploring better approaches, he was a valuable contributor across projects. I’d gladly recommend him to any team looking for a capable, fast-learning engineer who thrives in dynamic environments.",
    avatar: "",
    category: "saas"
  },
  {
    id: 3,
    name: "Simon Geiser",
    title: "Co-Founder/CEO OpenIAP | xJ.P. Morgan",
    company: "OpenIAP",
    quote: `I had the pleasure of working with Nabeel for over a year at OpenIAP (Tidedge). Nabeel stands out for his ability to quickly adapt to new technologies and stay ahead of trends in the software and AI space. He is always curious, proactive in learning, and not afraid to explore new tools or approaches. This mindset made him a valuable contributor to many projects, and his can-do attitude makes working with him a true pleasure.

I would gladly recommend Nabeel to any team looking for a capable engineer who is eager to learn, adapt, and contribute in fast-moving technical environments.`,
    avatar: "",
    category: "fullstack"
  },
 {
    id: 4,
    name: "Bilal Mehfooz",
    title: "Frontend Developer",
    company: "World Home Development",
    quote: "Nabeel is very good at backend development with Node.js. He writes clean and well-organized code and follows best practices. His work is reliable, easy to understand, and helps the whole team build better systems.",
    avatar: "",
    category: "backend"
  },
  {
    id: 5,
    name: "Mohsin Javed",
    title: "Full Stack Software Developer",
    company: "EuSopht",
    quote: "Nabeel significantly improved our database performance by optimizing MongoDB and SQL queries, reducing load times by up to 3x. His ability to identify bottlenecks and implement efficient solutions had an immediate impact on system responsiveness and overall performance.",
    avatar: "",
    category: "database"
  },
  
];

// Component for a single testimonial card
const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonialData[0], index: number }) => {
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Staggered animation - delay based on index
          setTimeout(() => {
            controls.start({ opacity: 1, y: 0 });
          }, index * 200); // 200ms delay between each card
        }
      },
      { threshold: 0.1 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [controls, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={controls}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ height: '100%' }}
    >
      <Box
        sx={{
          height: '100%',
          minHeight: 320,
          p: 4,
          borderRadius: '12px',
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
            backgroundColor: 'rgba(255, 255, 255, 0.07)',
          }
        }}
      >
        {/* Testimonial quote */}
        <Typography 
          variant="body1" 
          sx={{ 
            fontStyle: 'italic',
            color: 'rgba(255, 255, 255, 0.8)',
            mb: 3,
            flex: 1,
            fontSize: '1.05rem',
            lineHeight: 1.6,
            fontFamily: 'var(--font-roboto-serif)',
          }}
                  >
            &quot;{testimonial.quote}&quot;
          </Typography>
        
        <Box>
          <Divider sx={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            my: 2.5 
          }} />
          
          {/* Person info with avatar */}
          <Box sx={{ 
            display: 'flex',
            alignItems: 'center',
          }}>
            <Avatar 
              src={testimonial.avatar} 
              alt={testimonial.name}
              sx={{ 
                width: 60, 
                height: 60,
                mr: 2,
                border: '2px solid rgba(255, 255, 255, 0.2)',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: '#fff',
                fontSize: '1.5rem',
                fontWeight: 'bold'
              }}
            >
              {testimonial.name.charAt(0)}
            </Avatar>
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 'bold',
                  fontSize: '1.1rem',
                  color: 'white',
                  fontFamily: 'var(--font-roboto-serif)',
                  mb: 0.5
                }}
              >
                {testimonial.name}
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-roboto-serif)',
                }}
              >
                {testimonial.title} <Box component="span" sx={{ mx: 0.5, display: 'inline-block', fontSize: '0.6rem', position: 'relative', top: '-0.1em' }}>●</Box> {testimonial.company}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
};

// Tab categories for filtering testimonials
const tabCategories = [
  { label: 'All', value: 'all' },
  { label: 'SaaS', value: 'saas' },
  { label: 'Full-Stack', value: 'fullstack' },
  { label: 'Database', value: 'database' },
  { label: 'Backend', value: 'backend' }
];

const TestimonialsSection = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleTabChange = (event: React.SyntheticEvent, newValue: string) => {
    setActiveTab(newValue);
  };

  const filteredTestimonials = activeTab === 'all' 
    ? testimonialData 
    : testimonialData.filter(testimonial => testimonial.category === activeTab);

  return (
    <Box sx={{ 
      backgroundColor: '#121212', 
      py: { xs: 10, md: 12 },
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Static grid background - same as other sections */}
      <Box 
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.65,
          zIndex: 0,
          pointerEvents: 'none',
          backgroundColor: '#121212',
          backgroundImage: `
            linear-gradient(rgba(40, 40, 40, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(40, 40, 40, 0.5) 1px, transparent 1px),
            linear-gradient(rgba(40, 40, 40, 0.25) 1px, transparent 1px),
            linear-gradient(90deg, rgba(40, 40, 40, 0.25) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px, 40px 40px, 10px 10px, 10px 10px',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'radial-gradient(circle at center, rgba(25, 25, 25, 0) 0, #121212 100%)',
            zIndex: 1
          }
        }}
      />
      
      <Container id="testimonials" maxWidth={false} sx={{ maxWidth: '1600px', mx: 'auto', position: 'relative', zIndex: 1, px: { xs: 4, sm: 6, md: 3, lg: 2, xl: 3 } }}>
        <Box sx={{ mb: 8, textAlign: 'center' }}>
          <Typography
            variant="overline"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: '0.9rem',
              letterSpacing: '1.5px',
              mb: 1,
              display: 'block',
              fontFamily: 'var(--font-roboto-serif)',
            }}
          >
            TESTIMONIALS
          </Typography>
          <Box 
            sx={{ 
              width: '60px', 
              height: '4px', 
              backgroundColor: 'rgba(255, 255, 255, 0.3)', 
              mx: 'auto',
              mb: 3
            }} 
          />
          <Typography
            variant="h3"
            sx={{
              fontWeight: 'bold',
              mb: 4,
              fontSize: { xs: '1.75rem', sm: '2.2rem', md: '3.5rem' },
              fontFamily: 'var(--font-roboto-serif)',
            }}
          >
            Professional Recommendations
          </Typography>
          
          {/* Tabs for filtering testimonials - only render after client mount */}
          {isMounted && (
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              centered
              sx={{
                mb: 6,
                '& .MuiTabs-indicator': {
                  backgroundColor: '#fff',
                  height: '2px'
                },
                '& .MuiTab-root': {
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontFamily: 'var(--font-roboto-serif)',
                  fontSize: '0.9rem',
                  textTransform: 'none',
                  minWidth: 'auto',
                  px: 3,
                  '&.Mui-selected': {
                    color: '#fff'
                  },
                  '&:hover': {
                    color: 'rgba(255, 255, 255, 0.8)'
                  }
                }
              }}
            >
              {tabCategories.map((category) => (
                <Tab
                  key={category.value}
                  label={category.label}
                  value={category.value}
                />
              ))}
            </Tabs>
          )}
        </Box>
        
        {/* Testimonials Grid - 3 columns on desktop, 1 on mobile */}
        <Grid container spacing={3} alignItems="stretch">
          {filteredTestimonials.map((testimonial, index) => (
            <Grid item xs={12} md={4} key={testimonial.id} sx={{ display: 'flex' }}>
              <TestimonialCard testimonial={testimonial} index={index} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default TestimonialsSection; 