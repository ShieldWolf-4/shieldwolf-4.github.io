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
  },
});