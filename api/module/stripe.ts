import {httpClient} from "../apis";

export const getCheckoutSession = async (data) => {
    return await httpClient.post(`private/stripe/checkout-session/`, {
      ...data,
    });
};