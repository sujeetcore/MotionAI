// Demo pricing: change these when real plans are ready.
// `yearly` is the total price for one year.
export const pricing = [
  { name: 'Free', price: '$0', yearly: '$0', perks: ['Limited generations', 'Basic styles', 'Watermarked downloads'] },
  { name: 'Pro', price: '$19', yearly: '$190', perks: ['More generations', 'HD exports', 'No watermark'], featured: true },
  { name: 'Enterprise', price: 'Custom', yearly: 'Custom', perks: ['Custom limits', 'Team collaboration', 'Priority support'] },
]

// Columns: feature, Free, Pro, Enterprise
export const comparison = [
  ['Video generations', 'Limited', 'More', 'Custom'],
  ['AI styles', 'Basic', 'Premium', 'Premium'],
  ['Resolution', '720p', '1080p', '1080p'],
  ['Watermark', 'Yes', 'No', 'No'],
  ['Priority generation', '—', '✓', '✓'],
  ['Advanced video tools', '—', '—', '✓'],
  ['Team collaboration', '—', '—', '✓'],
  ['Priority support', '—', '—', '✓'],
  ['Custom integrations', '—', '—', '✓'],
]