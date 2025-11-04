import React from 'react';
import { Link, NavLink } from 'react-router';
import './Header.css'

const Header = () => {
    return (
        <div>
            <h3>This is a Header</h3>
            <nav>
                {/* <a href="/">Home</a>
                <a href="/Mobile">Mobile</a>
                <a href="/laptop">Laptop</a>
                <a href="/tablet">Tablet</a> */}
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/mobiles'>Mobiles</NavLink>
                <NavLink to='/laptops'>Laptops</NavLink>
                <NavLink to='/tablets'>Home</NavLink>
                <NavLink to='/users'>user</NavLink>
                <NavLink to='/users2'>user2</NavLink>
                <NavLink to='/posts'>Posts</NavLink>
            </nav>
        </div>
    );
};

export default Header;