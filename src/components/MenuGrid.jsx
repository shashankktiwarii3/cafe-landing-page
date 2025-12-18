import React from 'react';
import { motion } from 'framer-motion';


const menuItems = [
    {
        id: 1,
        name: 'Himalayan Cappuccino',
        price: '₹180',
        description: 'Freshly brewed coffee with a hint of local spices.',
        category: 'Coffee',
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 2,
        name: 'Dehradun Cheese Toast',
        price: '₹220',
        description: 'Grilled sourdough with local cheese and herbs.',
        category: 'Snacks',
        image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 3,
        name: 'Mountain Berry Smoothie',
        price: '₹250',
        description: 'Seasonal wild berries blended with yogurt.',
        category: 'Smoothies',
        image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=800'
    }
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const MenuGrid = () => {
    return (
        <motion.div
            className="menu-grid"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
        >
            {menuItems.map((menuItem) => (
                <motion.div key={menuItem.id} className="menu-card" variants={item}>
                    <div className="menu-image">
                        <img src={menuItem.image} alt={menuItem.name} />
                    </div>
                    <div className="menu-content">
                        <div className="menu-header">
                            <h3 className="menu-title">{menuItem.name}</h3>
                            <span className="menu-price">{menuItem.price}</span>
                        </div>
                        <p className="menu-description">{menuItem.description}</p>
                        <div className="menu-tags">
                            <span className="menu-tag">{menuItem.category}</span>
                        </div>
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
};

export default MenuGrid;
