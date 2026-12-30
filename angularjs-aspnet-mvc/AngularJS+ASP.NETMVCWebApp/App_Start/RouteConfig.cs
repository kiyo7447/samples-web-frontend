// --------------------------------------------------------------------------------------------------------------------
// <copyright file="RouteConfig.cs" company="">
//   Copyright © 2014 
// </copyright>
// --------------------------------------------------------------------------------------------------------------------
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Routing;

namespace App.Web1
{
	using System.Web.Routing;

	using App.Web1.Routing;

	public class RouteConfig
	{
		public static void RegisterRoutes(RouteCollection routes)
		{
			//routes.Add("Default", new DefaultRoute());

			routes.IgnoreRoute("{resource}.axd/{*pathInfo}");

			routes.MapRoute(
				name: "Login",
				url: "login",
				defaults: new { controller = "Home", action = "Login" }
			);

			// 存在しない画面を下のNotFoundへ回すため、コントローラーごとに対象を限定する。アクションを増やしたら追記する
			routes.MapRoute(
				name: "Home",
				url: "home/{action}",
				defaults: new { controller = "Home", action = "Index" },
				constraints: new { action = "Index|About|Contacts|Login" }
			);

			routes.MapRoute(
				name: "Jasmine",
				url: "jasmine/{action}",
				defaults: new { controller = "Jasmine" },
				constraints: new { action = "Run" }
			);

			routes.MapRoute(
				name: "Root",
				url: "",
				defaults: new { controller = "Home", action = "Index" }
			);

			routes.MapRoute(
				name: "NotFound",
				url: "{*path}",
				defaults: new { controller = "Error", action = "NotFound" }
			);

		}
	}
}
