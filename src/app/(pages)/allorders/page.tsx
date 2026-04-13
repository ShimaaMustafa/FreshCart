import apiServices from "@/services/api";
import { Order } from "@/interfaces/IOrder";
import {
  Package,
  MapPin,
  Phone,
  CreditCard,
  CheckCircle,
  Clock,
  Truck,
  XCircle,
  ShoppingBag,
  CalendarDays,
} from "lucide-react";

function StatusBadge({
  isPaid,
  isDelivered,
}: {
  isPaid: boolean;
  isDelivered: boolean;
}) {
  if (isDelivered) {
    return (
      <div className="container mx-auto py-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
          <CheckCircle size={12} />
          Delivered
        </span>
      </div>
    );
  }
  if (isPaid) {
    return (
        <div className="container mx-auto py-10">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
        <Truck size={12} />
        Paid · Shipping
      </span>
      </div>
    );
  }
  return (
      <div className="container mx-auto py-10">
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
      <Clock size={12} />
      Pending Payment
    </span>
    </div>
  );
}

function PaymentBadge({ method }: { method: string }) {
  const label = method === "cash" ? "Cash on Delivery" : method.toUpperCase();
  return (
      <div className="container mx-auto py-10">
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
      <CreditCard size={12} />
      {label}
    </span>
    </div>
  );
}

export default async function AllOrders() {
  const orders: Order[] = await apiServices.getOrders();

  return (
    <div className='container mx-auto'>
    <div className="min-h-screen bg-muted/30 py-10">
      <div className="container max-w-5xl px-4">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <ShoppingBag size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Orders</h1>
            <p className="text-sm text-muted-foreground">
              {orders.length} order{orders.length !== 1 ? "s" : ""} placed
            </p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-background py-24 text-center">
            <XCircle size={48} className="mb-4 text-muted-foreground/40" />
            <p className="text-lg font-semibold">No orders yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Your orders will appear here once you place one.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {orders.map((order: Order) => (
              <div
                key={order._id}
                className="overflow-hidden rounded-2xl border bg-background shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/40 px-5 py-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-1.5 text-sm font-semibold">
                      <Package size={15} className="text-muted-foreground" />
                      <span className="text-muted-foreground">Order</span>
                      <span className="font-mono text-xs text-foreground/70">
                        #{order._id.slice(-8).toUpperCase()}
                      </span>
                    </div>
                    <StatusBadge
                      isPaid={order.isPaid}
                      isDelivered={order.isDelivered}
                    />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarDays size={13} />
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                </div>

                <div className="px-5 py-5">
                  <div className="mb-5 flex flex-col gap-3">
                    {order.cartItems.map((item) => (
                      <div
                        key={item._id}
                        className="flex items-center gap-4 rounded-xl border bg-muted/20 p-3"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-white">
                          <img
                            src={item.product.imageCover}
                            alt={item.product.title}
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">
                            {item.product.title}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            Qty: {item.count}
                          </p>
                        </div>
                        <p className="shrink-0 text-sm font-semibold">
                          ${(item.price * item.count).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-4 border-t pt-4">
                    <div className="flex flex-col gap-1.5 text-sm">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <MapPin size={12} />
                        Shipping Address
                      </div>
                      <p className="font-medium">
                        {order.shippingAddress?.city}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.shippingAddress?.details}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone size={11} />
                        {order.shippingAddress?.phone}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 text-sm">
                      <div className="flex items-center gap-6 text-muted-foreground">
                        <span>Shipping</span>
                        <span>${order.shippingPrice}</span>
                      </div>
                      <div className="flex items-center gap-6 text-muted-foreground">
                        <span>Tax</span>
                        <span>${order.taxPrice}</span>
                      </div>
                      <div className="mt-1 flex items-center gap-6 border-t pt-1 font-bold">
                        <span>Total</span>
                        <span className="text-base">
                          ${order.totalOrderPrice.toLocaleString()}
                        </span>
                      </div>
                      <div className="mt-1">
                        <PaymentBadge method={order.paymentMethodType} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </div>
  );
}