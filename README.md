# Basilic for Shopify

[Versión en castellano](#castellano)

With this app, your customers pay the orders of your Shopify store with Basilic. After the purchase, they see a **Pay now** button on the Thank you page. When the payment arrives, Basilic marks the order as paid in Shopify.

You own the app. It is in your Shopify account and it operates only in your store.

**Time:** approximately 20 minutes, one time only.

## Before you start

- A Basilic account with the Shopify integration enabled.
- The owner account of the Shopify store, or a user with permission to create apps.
- [Node.js](https://nodejs.org) version 20 or later.
- **A passkey or two-step authentication** in your Shopify account. Shopify requires it to create apps. To set it up, open your store admin, click your store name at the bottom left, click your profile, and go to **Sign-in methods**.

## Step 1: Add your store in Basilic

1. Go to [getbasilic.com](https://getbasilic.com), open your hub, and open **Shopify**.
2. Type the domain of your store. It ends in `.myshopify.com`, for example `my-store.myshopify.com`.
3. Select the payment methods and click **Next**.

The page then guides you through the same steps as this file.

## Step 2: Download this project

```bash
git clone https://github.com/getbasilic/basilic-shopify.git
cd basilic-shopify
npm install
```

If you do not use git, click **Code**, download the ZIP file, and run `npm install` in the folder.

## Step 3: Create the app

1. Log in. This is always the first command.

   ```bash
   npm run login
   ```

   The command tells you to log out of Shopify in your browser: click your store name at the bottom left and click **Log out**. Then press Enter. The browser opens and must ask you to log in. **Use your passkey or two-step authentication**, not only a password, an email code or Google.

   If the terminal shows `Logged in` and the browser did not ask you, the old session is still open. Run `npm run login` again.

2. Create the app.

   ```bash
   npm run create-app
   ```

   Answer the questions:

   - **Organization:** select the organization of your store.
   - **Create this project as a new app:** Yes. Shopify does not ask this if you have no apps.
   - **App name:** `Basilic`.

## Step 4: Give two permissions and deploy

Go to [dev.shopify.com](https://dev.shopify.com) and open **Apps → Basilic → Settings**.

1. **Network access:** click **Enable network access**. Shopify asks you to confirm with your passkey. Without this permission, Shopify does not release the payment button.
2. **Protected customer data:** click **Manage**. In **Level 1: Customer data**, click **Select**, select **App functionality**, click **Apply reasons**, and click **Save**. Shopify can ask for your passkey. Then open this page again and make sure that it shows `Reasons: App functionality`. If it does not, select it and save again. Without this permission, Basilic cannot read the order.
3. Deploy the payment button. When the command asks to release a new version, answer Yes.

   ```bash
   npm run deploy
   ```

> If the **Verify** button does not respond, use a different browser. This page can fail in Brave.

## Step 5: Save the credentials in Basilic

1. In [dev.shopify.com](https://dev.shopify.com), open **Apps → Basilic → Settings**.
2. In **Credentials**, copy the **Client ID** and the **Client secret**.
3. Paste the two values in the Shopify page of your hub and click **Save and continue**.

The secret is a password. Do not send it to anyone and do not add it to a repository. Basilic stores it encrypted.

## Step 6: Install the app in your store

In the Shopify page of your hub, click **Install the app in your store**. Shopify shows the permissions of the app. Click **Install**, then go back to your hub.

Do step 5 first. If you install the app before that, it shows `No se pudo conectar Basilic`.

## Step 7: Show the payment button

In your store admin, go to **Settings → Checkout** and click **Edit** in your configuration. Use only one tab of the editor.

1. At the top left, click the **Apps** icon (the squares with a plus sign).
2. Next to **Basilic pay**, click **⊕** and select **Thank you**.
3. Click **⊕** again and select **Order status**.
4. Click **Save** at the top right.

The editor shows an example of the block. Your buyers see the real amount and the real button. You do not have to publish your store for this step.

## Step 8: Create the payment method

In your store admin, go to **Settings → Payments → Manual payment methods** and create a custom payment method.

Use the exact name that the Shopify card shows in Basilic. The default name is **Transferencia bancaria**. If the name is different, the payment button does not appear.

## Step 9: Do a test

1. Place a test order in your store and select the payment method that you created.
2. The Thank you page must show the Basilic block with the **Pay now** button.
3. Pay. After some minutes, the order shows as **Paid** in Shopify.

## Troubleshooting

| What you see | What to do |
|---|---|
| `This action requires you to log in with a secure method` | Run `npm run login`, log out in the browser when the command tells you, and use your passkey or two-step authentication. Then run the command again. |
| `Network access must be requested and approved` | Enable network access (step 4) and run `npm run deploy` again. |
| `Falta un permiso en Shopify` when you open the app | Do the protected customer data part of step 4. Then open the app again in your store. |
| `No se pudo conectar Basilic` when you open the app | Basilic does not have your store or your credentials yet, or the credentials are incorrect. Do step 1 and step 5. Then open the app again in your store. You do not have to install it again. |
| The Basilic block does not appear | Check the name of the payment method (step 8) and the block on the two pages (step 7). |
| The block shows an error | Check network access (step 4). |
| The order does not change to paid | Check protected customer data (step 4). If it is correct, contact Basilic. |

## Update

```bash
git pull
npm install
npm run deploy
```

---

## Castellano

Con esta app tus clientes pagan los pedidos de tu tienda Shopify con Basilic. La app es tuya: se crea en tu cuenta de Shopify y solo funciona en tu tienda.

**Necesitás:** una cuenta de Basilic con Shopify habilitado, ser dueño de la tienda (o tener permiso para crear apps), [Node.js](https://nodejs.org) 20 o más nuevo, y una passkey o la verificación en dos pasos activada en Shopify.

1. **Agregá tu tienda.** En [getbasilic.com](https://getbasilic.com), abrí tu hub y entrá en **Shopify**. Escribí el dominio de tu tienda (`mi-tienda.myshopify.com`), elegí los métodos de pago y tocá **"Siguiente"**. Esa página te guía por estos mismos pasos.
2. **Bajá el proyecto.**

   ```bash
   git clone https://github.com/getbasilic/basilic-shopify.git
   cd basilic-shopify
   npm install
   ```

3. **Entrá y creá la app.** El primer comando siempre es `npm run login`: te pide cerrar la sesión de Shopify en el navegador (clic en el nombre de tu tienda, abajo a la izquierda, y **"Cerrar sesión"**) y apretar Enter. Después entrá con tu passkey o con la verificación en dos pasos. Al crear la app, respondé que sí a crear una nueva y ponele de nombre `Basilic`.

   ```bash
   npm run login
   npm run create-app
   ```

4. **Dale dos permisos.** En [dev.shopify.com](https://dev.shopify.com), abrí **Apps → Basilic → Configuración**:
   - **Acceso a la red:** clic en **"Habilitar acceso a la red"** y confirmá con tu passkey. Si el botón "Verificar" no responde, probá con otro navegador.
   - **Datos protegidos de clientes:** **"Gestionar"** → Nivel 1 → **"Seleccionar"** → **"Funcionalidad de la app"** → **"Aplicar motivos"** → **"Guardar"**. Shopify puede pedirte tu passkey. Después volvé a entrar y revisá que diga **"Funcionalidad de la app"**; si no, elegilo y guardá de nuevo. Sin este permiso, Basilic no puede leer el pedido.
5. **Publicá el botón de pago.** Respondé que sí a publicar una versión nueva.

   ```bash
   npm run deploy
   ```

6. **Pegá las credenciales en tu hub.** Están en **Apps → Basilic → Configuración → Credenciales**: el **ID de cliente** y el **Secreto del cliente**. Pegalos en la página de Shopify de tu hub y tocá **"Guardar y seguir"**. El secreto es una contraseña: no se lo mandes a nadie.
7. **Instalá la app.** En la misma página, tocá **"Instalá la app en tu tienda"** y confirmá. Si la instalás antes de guardar las credenciales, vas a ver **"No se pudo conectar Basilic"**: completá los pasos 1 y 6 y volvé a abrir la app.
8. **Mostrá el botón de pago.** En tu tienda, entrá en **Configuración → Pantalla de pago** y editá tu configuración, en una sola pestaña. Arriba a la izquierda, tocá el ícono de apps (los cuadraditos con un +). Al lado de **"Basilic pay"**, tocá **⊕** y elegí **"Agradecimiento"**; tocá **⊕** otra vez y elegí **"Estado del pedido"**. Después guardá. El editor muestra un ejemplo del bloque; tus compradores ven el monto y el botón reales.
9. **Creá el medio de pago.** En tu tienda: **Configuración → Pagos → Métodos de pago manuales**. Usá exactamente el nombre que muestra tu tarjeta de Shopify en Basilic. Por defecto es **"Transferencia bancaria"**.
10. **Probá.** Hacé un pedido con ese medio de pago, pagá con el botón **"Pagar ahora"** y revisá que el pedido quede como pagado.
