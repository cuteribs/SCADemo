using Newtonsoft.Json;
using System.IO;

namespace NewtonsoftCase;

class Program
{
	static void Main()
	{
		var settings = new JsonSerializerSettings
		{
			TypeNameHandling = TypeNameHandling.All
		};

		using var sr = new StreamReader("test.json");
		var json = sr.ReadToEnd();
		var result = JsonConvert.DeserializeObject(json, settings);
		Console.WriteLine(result);
	}
}

public class HiddenClass
{
	public HiddenClass()
	{
		Console.WriteLine("HiddenClass constructed");
	}

	public void Start()
	{
		Console.WriteLine("Start method called");
	}
}