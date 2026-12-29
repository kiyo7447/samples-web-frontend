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

			routes.MapRoute(
				name: "Default",
				url: "{controller}/{action}/{id}",
				defaults: new { controller = "Home", action = "Index", id = UrlParameter.Optional },
				// 存在しない画面を下のNotFoundへ回すため、対象を限定する。アクションを増やしたら追記する
				constraints: new { controller = "Home|Jasmine|Error", action = "Index|About|Contacts|Login|Run|NotFound" }
			);

			routes.MapRoute(
				name: "NotFound",
				url: "{*path}",
				defaults: new { controller = "Error", action = "NotFound" }
			);

		}
	}
}
