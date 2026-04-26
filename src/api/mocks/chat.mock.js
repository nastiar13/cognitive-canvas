export const MOCK_CHATS = [
  {
    id: 'c1',
    title: 'Product recommendations for home office',
    lastMessage: 'I found 3 products that match your criteria.',
    timestamp: '2024-04-25T18:30:00Z',
  },
  {
    id: 'c2',
    title: 'Headphone comparison',
    lastMessage: 'The Quantum series offers the best value.',
    timestamp: '2024-04-24T14:10:00Z',
  },
  {
    id: 'c3',
    title: 'Outdoor gear for hiking',
    lastMessage: 'Based on your budget, I recommend the TrailBlaze boots.',
    timestamp: '2024-04-23T09:55:00Z',
  },
];

export const MOCK_MESSAGES = {
  c1: [
    {
      id: 'm1',
      role: 'user',
      content: 'I need help setting up a home office under $1000.',
      timestamp: '2024-04-25T18:25:00Z',
    },
    {
      id: 'm2',
      role: 'assistant',
      content:
        "Great! I've searched our product catalog and found **3 items** that would be perfect for your home office setup:\n\n1. **Ergonomic Mesh Office Chair** — $449.00\n   The full lumbar support will keep you comfortable during long sessions.\n\n2. **SmartHome Hub Pro** — $199.99\n   Centralise all your smart devices from one place.\n\n3. **Quantum Noise-Cancelling Headphones** — $349.99\n   Perfect for focused deep work.\n\n> Total: **$998.98** — just within your budget!\n\nWould you like more details on any of these?",
      timestamp: '2024-04-25T18:26:05Z',
    },
    {
      id: 'm3',
      role: 'user',
      content: 'Tell me more about the chair.',
      timestamp: '2024-04-25T18:28:00Z',
    },
    {
      id: 'm4',
      role: 'assistant',
      content:
        'The **Ergonomic Mesh Office Chair** (SKU: EMC-ERGO-1) features:\n\n- **Breathable mesh back** for all-day comfort\n- **6-way adjustable armrests**\n- **Lumbar support system** with independent depth and height control\n- Available in Black and Charcoal Grey\n\nIt has a **4.8/5 rating** and is currently **in stock** (18 units). Ready to add it to your cart?',
      timestamp: '2024-04-25T18:28:45Z',
    },
    {
      id: 'm5',
      role: 'user',
      content: 'I found 3 products that match your criteria.',
      timestamp: '2024-04-25T18:30:00Z',
    },
  ],
};
