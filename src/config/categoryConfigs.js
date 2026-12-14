export const COMPLETED_STATUSES = new Set([
  'completed',
  'watched',
  'bought',
  'purchased',
  'done',
  'visited',
])

export function isItemCompleted(status) {
  return COMPLETED_STATUSES.has((status || '').trim().toLowerCase())
}

export const CATEGORY_CONFIGS = {
  movies: {
    key: 'movies',
    title: 'Movies',
    singular: 'film',
    plural: 'films',
    addButtonLabel: 'Add Item',
    searchPlaceholder: 'Search movies...',
    filterAriaLabel: 'Filter movies by watch status',
    fallbackIcon: 'movie',
    defaultStatus: 'Pending',
    completedStatus: 'Watched',
    filters: [
      { value: 'all', label: 'All' },
      { value: 'pending', label: 'Pending' },
      { value: 'watched', label: 'Watched', aliases: ['watched', 'completed'] },
    ],
    statusOptions: [
      { value: 'Pending', label: 'Pending' },
      { value: 'Watched', label: 'Watched' },
      { value: 'Completed', label: 'Completed' },
    ],
    badgeVariant: (status) =>
      isItemCompleted(status) ? 'success' : 'status',
    formFields: [
      {
        name: 'title',
        label: 'Film Title',
        placeholder: 'e.g., Past Lives',
        required: true,
      },
      {
        name: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'Pending', label: 'Pending' },
          { value: 'Watched', label: 'Watched' },
          { value: 'Completed', label: 'Completed' },
        ],
      },
      {
        name: 'image_url',
        label: 'Image URL',
        placeholder: 'https://...',
      },
      {
        name: 'link',
        label: 'Link (Trailer / IMDb)',
        placeholder: 'https://...',
      },
      {
        name: 'notes',
        label: 'Notes',
        type: 'textarea',
        placeholder: 'Director, runtime, or watch notes...',
      },
    ],
  },
  shopping: {
    key: 'shopping',
    title: 'Shopping',
    singular: 'item',
    plural: 'items',
    addButtonLabel: 'Add Item',
    searchPlaceholder: 'Search shopping...',
    filterAriaLabel: 'Filter shopping items by status',
    fallbackIcon: 'shopping_bag',
    defaultStatus: 'Wishlist',
    completedStatus: 'Bought',
    filters: [
      { value: 'all', label: 'All' },
      { value: 'wishlist', label: 'Wishlist' },
      { value: 'priority', label: 'Priority' },
      { value: 'bought', label: 'Bought', aliases: ['bought', 'purchased'] },
    ],
    statusOptions: [
      { value: 'Wishlist', label: 'Wishlist' },
      { value: 'Priority', label: 'Priority' },
      { value: 'Bought', label: 'Bought' },
      { value: 'Purchased', label: 'Purchased' },
    ],
    badgeVariant: (status) => {
      if (isItemCompleted(status)) return 'success'
      if ((status || '').trim().toLowerCase() === 'priority') return 'warning'
      return 'status'
    },
    formFields: [
      {
        name: 'title',
        label: 'Item Name',
        placeholder: 'e.g., Ceramic Pour-Over Dripper',
        required: true,
      },
      {
        name: 'price',
        label: 'Price',
        placeholder: 'e.g., ₹2,499',
      },
      {
        name: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'Wishlist', label: 'Wishlist' },
          { value: 'Priority', label: 'Priority' },
          { value: 'Bought', label: 'Bought' },
          { value: 'Purchased', label: 'Purchased' },
        ],
      },
      {
        name: 'link',
        label: 'Store Link',
        placeholder: 'https://...',
      },
      {
        name: 'image_url',
        label: 'Image URL',
        placeholder: 'https://...',
      },
      {
        name: 'notes',
        label: 'Notes',
        type: 'textarea',
        placeholder: 'Details, sizing, or material notes...',
      },
    ],
  },
  haves: {
    key: 'haves',
    title: 'Haves',
    singular: 'item',
    plural: 'items',
    addButtonLabel: 'Add Item',
    searchPlaceholder: 'Search inventory...',
    filterAriaLabel: 'Filter inventory by category',
    fallbackIcon: 'inventory_2',
    defaultStatus: 'Essentials',
    filters: [
      { value: 'all', label: 'All' },
      { value: 'tech', label: 'Tech' },
      { value: 'essentials', label: 'Essentials' },
      { value: 'wardrobe', label: 'Wardrobe' },
      { value: 'other', label: 'Other' },
      { value: 'maintenance', label: 'Maintenance' },
    ],
    statusOptions: [
      { value: 'Tech', label: 'Tech' },
      { value: 'Essentials', label: 'Essentials' },
      { value: 'Wardrobe', label: 'Wardrobe' },
      { value: 'Other', label: 'Other' },
      { value: 'Maintenance', label: 'Maintenance' },
    ],
    badgeVariant: (status) =>
      status?.toLowerCase() === 'maintenance' ? 'warning' : 'status',
    formFields: [
      {
        name: 'title',
        label: 'Item Name',
        placeholder: 'e.g., Aluminum Keyboard',
        required: true,
      },
      {
        name: 'status',
        label: 'Group / Status',
        type: 'select',
        options: [
          { value: 'Tech', label: 'Tech' },
          { value: 'Essentials', label: 'Essentials' },
          { value: 'Wardrobe', label: 'Wardrobe' },
          { value: 'Other', label: 'Other' },
          { value: 'Maintenance', label: 'Maintenance' },
        ],
      },
      {
        name: 'price',
        label: 'Purchase Date / Value',
        placeholder: 'e.g., Purchased Dec 2026',
      },
      {
        name: 'link',
        label: 'Manual / Reference Link',
        placeholder: 'https://...',
      },
      {
        name: 'image_url',
        label: 'Image URL',
        placeholder: 'https://...',
      },
      {
        name: 'notes',
        label: 'Care & Notes',
        type: 'textarea',
        placeholder: 'Specs, maintenance cadence, or storage notes...',
      },
    ],
  },
  experiences: {
    key: 'experiences',
    title: 'Experiences',
    singular: 'experience',
    plural: 'experiences',
    addButtonLabel: 'Add Item',
    searchPlaceholder: 'Search experiences...',
    filterAriaLabel: 'Filter experiences by status',
    fallbackIcon: 'explore',
    defaultStatus: 'Upcoming',
    completedStatus: 'Completed',
    filters: [
      { value: 'all', label: 'All' },
      { value: 'upcoming', label: 'Upcoming' },
      { value: 'completed', label: 'Completed', aliases: ['completed', 'done'] },
    ],
    statusOptions: [
      { value: 'Upcoming', label: 'Upcoming' },
      { value: 'Completed', label: 'Completed' },
      { value: 'Done', label: 'Done' },
    ],
    badgeVariant: (status) =>
      isItemCompleted(status) ? 'success' : 'status',
    formFields: [
      {
        name: 'title',
        label: 'Experience Title',
        placeholder: 'e.g., Analog Listening Hour',
        required: true,
      },
      {
        name: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'Upcoming', label: 'Upcoming' },
          { value: 'Completed', label: 'Completed' },
          { value: 'Done', label: 'Done' },
        ],
      },
      {
        name: 'price',
        label: 'Duration / Budget',
        placeholder: 'e.g., 45 min · At Home',
      },
      {
        name: 'link',
        label: 'Reference Link',
        placeholder: 'https://...',
      },
      {
        name: 'image_url',
        label: 'Image URL',
        placeholder: 'https://...',
      },
      {
        name: 'notes',
        label: 'Notes',
        type: 'textarea',
        placeholder: 'Ritual details or notes...',
      },
    ],
  },
  places: {
    key: 'places',
    title: 'Places',
    singular: 'place',
    plural: 'places',
    addButtonLabel: 'Add Item',
    searchPlaceholder: 'Search places...',
    filterAriaLabel: 'Filter places by visit status',
    fallbackIcon: 'location_on',
    defaultStatus: 'Want to Visit',
    completedStatus: 'Visited',
    filters: [
      { value: 'all', label: 'All' },
      { value: 'want to visit', label: 'Want to Visit' },
      { value: 'visited', label: 'Visited' },
      { value: 'favourite', label: 'Favourite' },
    ],
    statusOptions: [
      { value: 'Want to Visit', label: 'Want to Visit' },
      { value: 'Visited', label: 'Visited' },
      { value: 'Favourite', label: 'Favourite' },
    ],
    badgeVariant: (status) => {
      const normalized = (status || '').trim().toLowerCase()
      if (isItemCompleted(normalized)) return 'success'
      if (normalized === 'favourite') return 'warning'
      return 'status'
    },
    formFields: [
      {
        name: 'title',
        label: 'Place Name',
        placeholder: 'e.g., Stonemill Matcha',
        required: true,
      },
      {
        name: 'status',
        label: 'Visit Status',
        type: 'select',
        options: [
          { value: 'Want to Visit', label: 'Want to Visit' },
          { value: 'Visited', label: 'Visited' },
          { value: 'Favourite', label: 'Favourite' },
        ],
      },
      {
        name: 'price',
        label: 'Area / Address',
        placeholder: 'e.g., Mission, San Francisco',
      },
      {
        name: 'link',
        label: 'Maps Link',
        placeholder: 'https://maps.google.com/?q=...',
      },
      {
        name: 'image_url',
        label: 'Image URL',
        placeholder: 'https://...',
      },
      {
        name: 'notes',
        label: 'Notes',
        type: 'textarea',
        placeholder: 'What to order, best time to go...',
      },
    ],
  },
}
