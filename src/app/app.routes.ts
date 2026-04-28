import { Routes } from '@angular/router';
import { isLoggedGuard } from './core/guards/is-logged.guard';
import { notLoggedGuard } from './core/guards/not-logged.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'auth', // Prefixed for clarity
    canActivate: [isLoggedGuard],
    loadComponent: () =>
      import('./core/layout/auth/auth.component').then((c) => c.AuthComponent),
    children: [
      { path: '', redirectTo: 'register', pathMatch: 'full' },
      {
        path: 'register',
        loadComponent: () =>
          import('./core/page/register/register.component').then(
            (c) => c.RegisterComponent
          ),
        title: 'Register',
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./core/page/login/login.component').then(
            (c) => c.LoginComponent
          ),
        title: 'Login',
      },
       {
        path: 'forget',
        loadComponent: () =>
          import('./core/page/forget-password/forget-password.component').then(
            (c) => c.ForgetPasswordComponent
          ),
        title: 'Forgot Password',
      },
    ],
  },
  {
    path: '',
    canActivate: [notLoggedGuard],
    loadComponent: () =>
      import('./core/layout/blank/blank.component').then(
        (c) => c.BlankComponent
      ),
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        loadComponent: () =>
          import('./feature/home/home.component').then(
            (c) => c.HomeComponent
          ),
        title: 'Home',
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./feature/products/products.component').then(
            (c) => c.ProductsComponent
          ),
        title: 'Products',
      },
      {
        path: 'categories',
        loadComponent: () =>
          import('./feature/pages/categories/categories.component').then(
            (c) => c.CategoriesComponent
          ),
        title: 'Categories',
      },
      {
        path: 'brands',
        loadComponent: () =>
          import('./feature/pages/brands/brands.component').then(
            (c) => c.BrandsComponent
          ),
        title: 'Brands',
      },
      {
        path:'cart',
        loadComponent: () =>
          import('./feature/pages/cart/cart.component').then(
            (c) => c.CartComponent
          ),
        title: 'Cart',
      },
      {
        path:'allorders',
        loadComponent: () =>
          import('./feature/pages/allorders/allorders.component').then(
            (c) => c.AllordersComponent
          ),
        title: 'Allorders',
      },
      {
        path:'wishlist',
        loadComponent: () =>
          import('./feature/pages/wishlist/wishlist.component').then(
            (c) => c.WishlistComponent
          ),
        title: 'Allorders',
      },
      {
        path:'checkout/:id',
        loadComponent: () =>
          import('./feature/pages/checkout/checkout.component').then(
            (c) => c.CheckoutComponent
          ),
        title: 'Cart',
      },
      {
        path: 'product-details/:id',
        loadComponent: () =>
          import(
            './feature/pages/product-details/product-details.component'
          ).then((c) => c.ProductDetailsComponent),
        title: 'Product Details',
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./feature/pages/not-found/not-found.component').then(
        (c) => c.NotFoundComponent
      ),
    title: 'Not Found Page',
  },
];