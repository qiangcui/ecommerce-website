import axios, { AxiosInstance } from 'axios';

const subdomain = process.env.EZRENTOUT_SUBDOMAIN || '';
const apiToken = process.env.EZRENTOUT_API_TOKEN || '';

function getClient(): AxiosInstance {
  const baseURL = `https://${subdomain}.ezrentout.com`;
  return axios.create({
    baseURL,
    headers: {
      Token: apiToken,
      'Content-Type': 'application/json',
    },
  });
}

export function isEzRentOutConfigured(): boolean {
  return !!(subdomain && apiToken);
}

export interface SyncOrderParams {
  order_number: string;
  customer_email: string;
  customer_name: string | null;
  customer_phone: string | null;
  booking_date: string | null;
  booking_time_slot: string | null;
  line_items: unknown[];
}

/** Find customer by email (GET customers filter). */
export async function findCustomerByEmail(email: string): Promise<{ id: number } | null> {
  const client = getClient();
  try {
    const res = await client.get('/customers.api', { params: { 'customer[email]': email } });
    const data = res.data;
    const list = Array.isArray(data) ? data : data?.customers ?? data?.data ?? [];
    const cust = list.find((c: { email?: string }) => (c.email || '').toLowerCase() === email.toLowerCase());
    return cust?.id != null ? { id: cust.id } : null;
  } catch (e: unknown) {
    if (axios.isAxiosError(e) && e.response && e.response.status >= 400) {
      console.error('EZRentOut findCustomerByEmail:', e.response.status, e.response.data);
    }
    return null;
  }
}

/** Create customer. */
export async function createCustomer(params: {
  email: string;
  first_name: string;
  last_name: string;
  phone_number?: string;
}): Promise<{ id: number } | null> {
  const client = getClient();
  try {
    const [first = '', ...rest] = (params.first_name + ' ' + params.last_name).trim().split(/\s+/);
    const last = rest.join(' ') || first;
    const res = await client.post('/customers.api', {
      customer: {
        first_name: first,
        last_name: last,
        email: params.email,
        phone_number: params.phone_number || '',
      },
    });
    const id = res.data?.customer?.id ?? res.data?.id;
    return id != null ? { id: Number(id) } : null;
  } catch (e: unknown) {
    if (axios.isAxiosError(e) && e.response && e.response.status >= 400) {
      console.error('EZRentOut createCustomer:', e.response.status, e.response.data);
    }
    return null;
  }
}

/** Create basket (order). */
export async function createBasket(customerId: number, description: string, expectedCheckoutDate?: string): Promise<{ id: number } | null> {
  const client = getClient();
  try {
    const body: Record<string, unknown> = {
      basket: {
        customer_id: customerId,
        description,
      },
    };
    if (expectedCheckoutDate) body.basket = { ...(body.basket as object), expected_checkout_date: expectedCheckoutDate };
    const res = await client.post('/baskets.api', body);
    const id = res.data?.basket?.id ?? res.data?.id;
    return id != null ? { id: Number(id) } : null;
  } catch (e: unknown) {
    if (axios.isAxiosError(e) && e.response && (e.response.status === 429 || e.response.status >= 400)) {
      console.error('EZRentOut createBasket:', e.response.status, e.response.data);
    }
    return null;
  }
}

/** Sync order to EZRentOut: find or create customer, create basket. Optional booking can be added via PATCH baskets/{id}/reservation.api. */
export async function syncOrderToEzRentOut(params: SyncOrderParams): Promise<void> {
  if (!isEzRentOutConfigured()) return;

  let customerId: number | null = null;
  const found = await findCustomerByEmail(params.customer_email);
  if (found) customerId = found.id;
  else {
    const name = params.customer_name || params.customer_email;
    const created = await createCustomer({
      email: params.customer_email,
      first_name: name,
      last_name: '',
      phone_number: params.customer_phone || undefined,
    });
    if (created) customerId = created.id;
  }
  if (customerId == null) {
    console.error('EZRentOut: could not find or create customer for', params.customer_email);
    return;
  }

  let expectedCheckout: string | undefined;
  if (params.booking_date) {
    const [y, m, d] = params.booking_date.split('-');
    if (y && m && d) expectedCheckout = `${m}/${d}/${y}`;
  }

  const basket = await createBasket(customerId, params.order_number, expectedCheckout);
  if (!basket) {
    console.error('EZRentOut: could not create basket for order', params.order_number);
    return;
  }
  // Optional: PATCH baskets/{id}/reservation.api for booking from/to times
}
