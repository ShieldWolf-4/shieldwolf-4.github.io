import { config, fields, singleton } from '@keystatic/core';

const ringImageField = fields.image({
  label: 'Image',
  directory: 'public/images/header-images',
  publicPath: '/images/header-images/',
  validation: { isRequired: true },
});

export default config({
  storage: {
    kind: 'local',
  },
  ui: {
    brand: { name: 'Randal Heath' },
  },
  singletons: {
    profile: singleton({
      label: 'Profile',
      path: 'src/content/profile',
      format: 'json',
      schema: {
        name: fields.text({
          label: 'Name',
          validation: { length: { min: 1 } },
        }),
        bio: fields.text({
          label: 'Bio',
          multiline: true,
        }),
      },
    }),
    navbarLogo: singleton({
      label: 'Navbar Logo',
      path: 'src/content/navbar-logo',
      schema: {
        logo: fields.image({
          label: 'Logo',
          directory: 'public/images/navbar-logo',
          publicPath: '/images/navbar-logo/',
          validation: { isRequired: true },
        }),
      },
    }),
    headerAnimation: singleton({
      label: 'Header Images',
      path: 'src/content/header-images',
      schema: {
        logo: fields.image({
          label: 'Logo',
          directory: 'public/images/header-images',
          publicPath: '/images/header-images/',
          validation: { isRequired: true },
        }),
        ringOne: fields.array(ringImageField,{
          label: 'Ring One (12 Images - Inner, Slowest, Smallest)',
          validation: { length: { min: 12, max: 12 } },
        }),
        ringTwo: fields.array(ringImageField,{
          label: 'Ring Two (12 Images - Middle, Medium Speed, Medium Size)',
          validation: { length: { min: 12, max: 12 } },
        }),
        ringThree: fields.array(ringImageField,{
          label: 'Ring Three (12 Images - Outer, Fastest, Largest)',
          validation: { length: { min: 12, max: 12 } },
        })
      },
    }),
    profilePicture: singleton({
      label: 'Profile Picture',
      path: 'src/content/profile-picture',
      schema: {
        image: fields.image({
          label: 'Profile Picture',
          directory: 'public/images/profile-picture',
          publicPath: '/images/profile-picture/',
          validation: { isRequired: true },
        })
      },
    }),
    socialIcons: singleton({
      label: 'Social Icons',
      path: 'src/content/social-icons',
      schema: {
        instagramIcon: fields.image({
          label: 'Instagram Icon',
          directory: 'public/images/social-icons',
          publicPath: '/images/social-icons/',
          validation: { isRequired: true },
        }),
        linkedinIcon: fields.image({
          label: 'LinkedIn Icon',
          directory: 'public/images/social-icons',
          publicPath: '/images/social-icons/',
          validation: { isRequired: true },
        }),
        youtubeIcon: fields.image({
          label: 'YouTube Icon',
          directory: 'public/images/social-icons',
          publicPath: '/images/social-icons/',
          validation: { isRequired: true },
        }),
      },
    }),
  },
});