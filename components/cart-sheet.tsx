"use client"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { useStore } from "@/lib/store"
import Image from "next/image"
import { MinusCircle, PlusCircle, Trash2, ShoppingCart } from 'lucide-react' // Added ShoppingCart import
import Link from "next/link"
import { useToast } from "@/components/ui/use-toast"

interface CartSheetProps {
  children: React.ReactNode
}

export function CartSheet({ children }: CartSheetProps) {
  const { cart, removeFromCart, updateQuantity, getCartTotal, getCartItemCount } = useStore()
  const { toast } = useToast()

  const handleRemove = (productId: string, productName: string) => {
    removeFromCart(productId)
    toast({
      title: "Item Removed",
      description: `${productName} has been removed from your cart.`,
      variant: "destructive",
    })
  }

  const handleUpdateQuantity = (productId: string, newQuantity: number, productName: string) => {
    if (newQuantity < 1) {
      handleRemove(productId, productName);
    } else {
      updateQuantity(productId, newQuantity)
      toast({
        title: "Quantity Updated",
        description: `Quantity for ${productName} updated to ${newQuantity}.`,
      })
    }
  }

  const totalItems = getCartItemCount()
  const cartTotal = getCartTotal()

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Your Cart ({totalItems})</SheetTitle>
        </SheetHeader>
        <Separator />
        {totalItems === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center text-muted-foreground">
            <ShoppingCart className="h-16 w-16 mb-4 opacity-50" />
            <p className="text-lg font-semibold">Your cart is empty.</p>
            <p className="text-sm">Start adding some amazing products!</p>
            <Link href="/shop">
              <Button className="mt-4">Go to Shop</Button>
            </Link>
          </div>
        ) : (
          <ScrollArea className="flex-1 py-4">
            <div className="grid gap-6 pr-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border">
                    <Image
                      src={item.image || "/placeholder.svg?height=80&width=80&query=product"}
                      alt={item.name}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex-1 grid gap-1">
                    <h3 className="font-medium text-sm line-clamp-1">{item.name}</h3>
                    <p className="text-muted-foreground text-xs">
                      {item.category}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1, item.name)}
                        >
                          <MinusCircle className="h-4 w-4" />
                          <span className="sr-only">Decrease quantity</span>
                        </Button>
                        <span className="text-sm font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1, item.name)}
                        >
                          <PlusCircle className="h-4 w-4" />
                          <span className="sr-only">Increase quantity</span>
                        </Button>
                      </div>
                      <p className="text-sm font-semibold">
                        ETB {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleRemove(item.id, item.name)}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                    <span className="sr-only">Remove item</span>
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
        <Separator className="mt-auto" />
        <SheetFooter className="flex flex-col gap-2 pt-4">
          <div className="flex justify-between text-lg font-semibold">
            <span>Total:</span>
            <span>ETB {cartTotal.toFixed(2)}</span>
          </div>
          <Button asChild className="w-full">
            <Link href="/checkout">Proceed to Checkout</Link>
          </Button>
          <Button variant="outline" asChild className="w-full">
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
