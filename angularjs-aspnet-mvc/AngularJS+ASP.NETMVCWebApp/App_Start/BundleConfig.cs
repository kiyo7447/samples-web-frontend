// --------------------------------------------------------------------------------------------------------------------
// <copyright file="BundleConfig.cs" company="">
//   Copyright © 2014 
// </copyright>
// --------------------------------------------------------------------------------------------------------------------

namespace App.Web1
{
	using System.Web;
	using System.Web.Optimization;

	public class BundleConfig
	{
		// For more information on bundling, visit http://go.microsoft.com/fwlink/?LinkId=301862
		public static void RegisterBundles(BundleCollection bundles)
		{
			// 同梱の圧縮機能（WebGrease）は、CSS変数やES2015以降の構文に対応していない。
			// そのため、StyleBundleとScriptBundleは使わず、圧縮済みのファイルをBundleでまとめる
			bundles.Add(new Bundle("~/content/css/app").Include(
				"~/content/bootstrap.min.css",
				"~/content/app.css"));

			bundles.Add(new Bundle("~/js/jquery").Include(
				"~/scripts/jquery-{version}.js"));

			bundles.Add(new Bundle("~/js/angular").Include(
				"~/scripts/angular.min.js",
				"~/scripts/angular-ui-router.min.js",
				"~/scripts/angular-cookies.min.js"));

			bundles.Add(new Bundle("~/js/bootstrap").Include(
				"~/scripts/bootstrap.bundle.min.js"));

			bundles.Add(new Bundle("~/js/app").Include(
				"~/scripts/filters.js",
				"~/scripts/services.js",
				"~/scripts/directives.js",
				"~/scripts/controllers.js",
				"~/scripts/app.js"));
		}
	}
}
