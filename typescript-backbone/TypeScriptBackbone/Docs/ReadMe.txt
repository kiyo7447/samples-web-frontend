validationの後の処理

	Backbone 1.1.2のcreate()は、既定ではvalidateを呼ばない。
	{ validate: true } を渡すと検証し、失敗するとコレクションでinvalidイベントが発生する。
	画面の#msgには、このイベントを受けてエラーを表示している。
