import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { MemoryRouter, Routes, Route } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import Cart from '../src/Cart';


describe("Cart Page", ()=>{
    const fakeCart = [{
        item: {id: 5, title: "Test item", price: 9.99},
        quantity: 10,
    }];

    it("it renders cart items", ()=> {
        render(
            <Cart
                cartItems={fakeCart}
                removeFromCart={() => {}}
                handleIncrement={() => {}}
                handleDecrement={() => {}}
            />
        )

        expect(screen.getByText(/Test item/i)).toBeInTheDocument();
        expect(screen.getByText(/Quantity: 10/i)).toBeInTheDocument();
        expect(screen.getByText((content) => content.includes("Total: $99.9"))).toBeInTheDocument();
    })

    it("calls increment when + is clicked", async ()=>{
        const fakeIncrement = vi.fn();
        const user = userEvent.setup();

        render(
            <Cart
                cartItems={fakeCart}
                removeFromCart={()=>{}}
                handleIncrement={fakeIncrement}
                handleDecrement={() => {}}
            />
        )

        const button = screen.getByRole("button", {name: "+"});
        await user.click(button);

        expect(fakeIncrement).toHaveBeenCalledWith(fakeCart[0].item);
    })

    it("calls decrement when - is clicked", async ()=>{
        const fakeDecrement = vi.fn();
        const user = userEvent.setup();

        render(
            <Cart
                cartItems={fakeCart}
                removeFromCart={()=>{}}
                handleIncrement={() => {}}
                handleDecrement={fakeDecrement}
            />
        )

        const button = screen.getByRole("button", {name: "-"});
        await user.click(button);

        expect(fakeDecrement).toHaveBeenCalledWith(fakeCart[0].item);
    })

    it("calls remove Cart when delete button clicked", async ()=>{
        const fakeRemoveCart = vi.fn();
        const user = userEvent.setup();

        render(
            <Cart
                cartItems={fakeCart}
                removeFromCart={fakeRemoveCart}
                handleIncrement={() => {}}
                handleDecrement={() => {}}
            />
        )

        const button = screen.getByRole("button", {name: "Delete"});
        await user.click(button);

        expect(fakeRemoveCart).toHaveBeenCalledWith(fakeCart[0].item);
    })
})

